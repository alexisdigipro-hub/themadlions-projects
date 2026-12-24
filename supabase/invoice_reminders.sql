-- The payment reminders (Alex, 24 Dec 2026): the day an invoice is due an email leaves to the client, Alex in Cc.
-- The email itself is the Edge Function invoice-reminders; here are its log, its key and its clock. Safe to run again.
-- Nothing leaves while finance.settings.invoiceReminders.on is not true (Finance > Invoices > … > Payment reminders).

-- one row for each thing that happened to an invoice; the primary key is what stops the same email leaving twice:
--   client   the email on the day it was due (n 1), by itself
--   missing  Alex was told its client has no address
--   ask      Alex was asked by email whether to remind again (n: how many days late it was)
--   again    a reminder Alex sent after that question (n: which email it is, 2, 3 …)
--   later    he said Not now
create table if not exists public.invoice_reminders (
  invoice_id text not null,
  kind text not null default 'client' check (kind in ('client', 'missing', 'ask', 'again', 'later')),
  n int not null default 1,
  workspace_id uuid not null references public.workspaces(id) on delete cascade,
  due date not null,
  sent_to jsonb not null default '[]'::jsonb,
  status text not null default 'sending' check (status in ('sending', 'sent', 'failed')),
  note text,
  at timestamptz not null default now(),
  primary key (invoice_id, kind, n)
);
alter table public.invoice_reminders enable row level security;
drop policy if exists invoice_reminders_admin on public.invoice_reminders;
create policy invoice_reminders_admin on public.invoice_reminders for select to authenticated using (workspace_id = (select my_ws()) and (select is_admin()));
revoke all on public.invoice_reminders from anon, authenticated;
grant select on public.invoice_reminders to authenticated;
grant select, insert, update on public.invoice_reminders to service_role;

-- takes the invoices nobody has written about yet; one that failed, or was left half way half an hour ago, is taken again
create or replace function public.reminder_claim(p_ws uuid, p_ids text[], p_due date, p_kind text, p_to jsonb, p_n int default 1) returns setof text
language sql set search_path = '' as $$
  insert into public.invoice_reminders as r (invoice_id, kind, workspace_id, due, sent_to, n)
  select distinct x, p_kind, p_ws, p_due, p_to, p_n from unnest(p_ids) x
  on conflict (invoice_id, kind, n) do update set status = 'sending', due = excluded.due, sent_to = excluded.sent_to, note = null, at = now()
    where r.status = 'failed' or (r.status = 'sending' and r.at < now() - interval '30 minutes')
  returning invoice_id
$$;
revoke all on function public.reminder_claim(uuid, text[], date, text, jsonb, int) from public, anon, authenticated;
grant execute on function public.reminder_claim(uuid, text[], date, text, jsonb, int) to service_role;

-- the reminders after the first leave from the hub, when an administrator presses Send. Claimed first, so two open
-- windows cannot both send: an invoice written about in the last 20 hours, or not Sent any more, is not given.
create or replace function public.reminder_again(p_ids text[], p_to jsonb) returns setof text
language plpgsql security definer set search_path = '' as $$
declare i record;
begin
  if not public.is_admin() then raise exception 'Administrators only.'; end if;
  perform pg_advisory_xact_lock(hashtext('invoice_reminders'));
  for i in select f.id, (f.data ->> 'dueDate')::date as due from public.finance f
           where f.workspace_id = public.my_ws() and f.kind = 'invoice' and f.id = any(p_ids) and f.data ->> 'status' = 'sent' and coalesce(f.data ->> 'dueDate', '') <> '' loop
    continue when exists (select 1 from public.invoice_reminders r where r.invoice_id = i.id and r.kind in ('client', 'again') and r.status <> 'failed' and r.at > now() - interval '20 hours');
    insert into public.invoice_reminders (invoice_id, kind, n, workspace_id, due, sent_to)
      values (i.id, 'again', (select count(*) + 1 from public.invoice_reminders r where r.invoice_id = i.id and r.kind in ('client', 'again') and r.status <> 'failed'), public.my_ws(), i.due, p_to)
      on conflict (invoice_id, kind, n) do nothing;
    if found then return next i.id; end if;
  end loop;
end $$;
-- it left, or it did not (then it can be tried again)
create or replace function public.reminder_again_done(p_ids text[], p_ok boolean) returns void
language plpgsql security definer set search_path = '' as $$
begin
  if not public.is_admin() then raise exception 'Administrators only.'; end if;
  if p_ok then
    update public.invoice_reminders set status = 'sent', at = now() where workspace_id = public.my_ws() and kind = 'again' and status = 'sending' and invoice_id = any(p_ids);
  else
    delete from public.invoice_reminders where workspace_id = public.my_ws() and kind = 'again' and status = 'sending' and invoice_id = any(p_ids);
  end if;
end $$;
-- Not now: the question comes back in two days
create or replace function public.reminder_later(p_ids text[]) returns void
language plpgsql security definer set search_path = '' as $$
begin
  if not public.is_admin() then raise exception 'Administrators only.'; end if;
  perform pg_advisory_xact_lock(hashtext('invoice_reminders'));
  insert into public.invoice_reminders (invoice_id, kind, n, workspace_id, due, status)
    select f.id, 'later', (select count(*) + 1 from public.invoice_reminders r where r.invoice_id = f.id and r.kind = 'later'), f.workspace_id, (f.data ->> 'dueDate')::date, 'sent'
    from public.finance f where f.workspace_id = public.my_ws() and f.kind = 'invoice' and f.id = any(p_ids) and coalesce(f.data ->> 'dueDate', '') <> ''
    on conflict (invoice_id, kind, n) do nothing;
end $$;
revoke all on function public.reminder_again(text[], jsonb), public.reminder_again_done(text[], boolean), public.reminder_later(text[]) from public, anon;
grant execute on function public.reminder_again(text[], jsonb), public.reminder_again_done(text[], boolean), public.reminder_later(text[]) to authenticated;

-- the key between the clock and the Edge Function, made here once
create table if not exists public.reminder_hook (id int primary key default 1 check (id = 1), token uuid not null default gen_random_uuid());
insert into public.reminder_hook (id) values (1) on conflict (id) do nothing;
alter table public.reminder_hook enable row level security;
revoke all on public.reminder_hook from anon, authenticated;
grant select on public.reminder_hook to service_role;

create or replace function public.invoice_reminders_run() returns void
language plpgsql security definer set search_path = '' as $$
begin
  if not exists (select 1 from public.finance where kind = 'settings' and data -> 'invoiceReminders' -> 'on' = 'true'::jsonb) then return; end if;
  perform net.http_post(
    url := 'https://naibamqexcqnqhbbqafa.supabase.co/functions/v1/invoice-reminders',
    body := '{}'::jsonb,
    headers := jsonb_build_object('Content-Type', 'application/json', 'x-reminder-hook', (select token::text from public.reminder_hook where id = 1)),
    timeout_milliseconds := 60000);
end $$;
revoke all on function public.invoice_reminders_run() from public, anon, authenticated;

-- every hour from 6 to 15 UTC; the function itself waits for 9 in the morning in Athens, summer and winter. The later
-- hours are for an attempt that failed, or an address added the same day.
select cron.unschedule('invoice-reminders') where exists (select 1 from cron.job where jobname = 'invoice-reminders');
select cron.schedule('invoice-reminders', '5 6-15 * * *', 'select public.invoice_reminders_run()');
