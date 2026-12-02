-- Two guards so data cannot quietly go missing again (Alex, 2 Dec 2026, after the invoice profile, stamp, clients and
-- services were wiped: "I caught it now, but if something goes missing and I don't notice?"). Safe to run again.

-- 1. Finance settings are only ever added to or changed, never shrunk, whatever a screen sends: the database lays the
--    new settings over the stored ones. A key really meant to go can still be set to null.
create or replace function finance_settings_keep() returns trigger
language plpgsql set search_path = public as $$
begin
  if new.kind = 'settings' and old.kind = 'settings' then
    new.data := coalesce(old.data, '{}'::jsonb) || coalesce(new.data, '{}'::jsonb);
  end if;
  return new;
end $$;
drop trigger if exists finance_settings_keep on finance;
create trigger finance_settings_keep before update on finance for each row execute function finance_settings_keep();

-- 2. Every morning, after the daily backup, today's backup is compared with yesterday's. A part of the data that shrank
--    sharply (a tenth or more and at least 3 rows), a finance setting that disappeared, or the invoice stamp gone, is
--    written to data_alerts; the hub shows it to the administrators until one of them presses Got it.
create table if not exists data_alerts (
  id bigserial primary key,
  workspace_id uuid not null references workspaces(id) on delete cascade,
  at timestamptz not null default now(),
  items jsonb not null default '[]'::jsonb,
  seen_at timestamptz,
  seen_by uuid
);
alter table data_alerts enable row level security;
drop policy if exists data_alerts_admin on data_alerts;
create policy data_alerts_admin on data_alerts for select to authenticated using (workspace_id = my_ws() and is_admin());
revoke all on data_alerts from anon, authenticated;
grant select on data_alerts to authenticated;

create or replace function data_alert_seen(p_id bigint) returns void
language sql security definer set search_path = public as $$
  update data_alerts set seen_at = now(), seen_by = auth.uid() where id = p_id and workspace_id = my_ws() and is_admin()
$$;
revoke all on function data_alert_seen(bigint) from public, anon;
grant execute on function data_alert_seen(bigint) to authenticated;

-- what changed between two backups of one workspace, as a list of plain sentences
create or replace function data_compare(p_old bigint, p_new bigint) returns jsonb
language plpgsql stable set search_path = public as $$
declare o jsonb; n jsonb; k text; a int; b int; out jsonb := '[]'::jsonb; os jsonb; ns jsonb;
begin
  select data into o from backups where id = p_old;
  select data into n from backups where id = p_new;
  if o is null or n is null then return out; end if;
  for k in select jsonb_object_keys(o) loop
    if jsonb_typeof(o -> k) = 'array' then
      a := jsonb_array_length(o -> k);
      b := case when jsonb_typeof(n -> k) = 'array' then jsonb_array_length(n -> k) else 0 end;
      if a - b >= 3 and b < a * 0.9 then
        out := out || jsonb_build_array(format('%s: %s rows yesterday, %s today', k, a, b));
      end if;
    end if;
  end loop;
  select r -> 'data' into os from jsonb_array_elements(case when jsonb_typeof(o -> 'finance') = 'array' then o -> 'finance' else '[]' end) r where r ->> 'kind' = 'settings' limit 1;
  select r -> 'data' into ns from jsonb_array_elements(case when jsonb_typeof(n -> 'finance') = 'array' then n -> 'finance' else '[]' end) r where r ->> 'kind' = 'settings' limit 1;
  if os is not null then
    for k in select jsonb_object_keys(os) loop
      if not (coalesce(ns, '{}'::jsonb) ? k) then out := out || jsonb_build_array(format('Finance settings: "%s" is gone', k)); end if;
    end loop;
    if coalesce(os -> 'invoiceProfile' ->> 'stamp', '') <> '' and coalesce(ns -> 'invoiceProfile' ->> 'stamp', '') = '' then
      out := out || jsonb_build_array('Invoices: the stamp and signature are gone');
    end if;
  end if;
  return out;
end $$;

create or replace function data_watch() returns void
language plpgsql security definer set search_path = public as $$
declare w uuid; ids bigint[]; found jsonb;
begin
  for w in select id from workspaces loop
    select array_agg(id order by taken_at desc) into ids from (select id, taken_at from backups where workspace_id = w order by taken_at desc limit 2) x;
    if array_length(ids, 1) = 2 then
      found := data_compare(ids[2], ids[1]);
      if jsonb_array_length(found) > 0 then insert into data_alerts (workspace_id, items) values (w, found); end if;
    end if;
  end loop;
end $$;
revoke all on function data_watch() from public, anon, authenticated;
revoke all on function data_compare(bigint, bigint) from public, anon, authenticated;

select cron.unschedule('data-watch') where exists (select 1 from cron.job where jobname = 'data-watch');
select cron.schedule('data-watch', '20 3 * * *', 'select public.data_watch()');
