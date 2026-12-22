-- Trash for projects (Alex, 22 Dec 2026: "4"). A deleted project used to be gone at once; now it waits 30 days, whole, with
-- its calendar entries, its payments in Finance and its jobs in My Finance, and an administrator brings it back from
-- Settings > Data > Deleted projects. Everything else in the hub sees it as deleted meanwhile. Safe to run again.

create table if not exists project_trash (
  id uuid primary key default gen_random_uuid(),
  workspace_id uuid not null references workspaces(id) on delete cascade,
  project_id text not null,
  title text not null default '',
  deleted_at timestamptz not null default now(),
  deleted_by uuid,
  deleted_name text not null default '',
  project jsonb not null,
  rows jsonb not null default '{}'::jsonb
);
create index if not exists project_trash_ws on project_trash (workspace_id, deleted_at desc);
alter table project_trash enable row level security;
drop policy if exists project_trash_read on project_trash;
create policy project_trash_read on project_trash for select to authenticated using (workspace_id = my_ws() and is_admin());
revoke all on project_trash from anon, authenticated;
grant select on project_trash to authenticated;

-- into the trash: the project and the rows the app takes away with it, copied and deleted in one step
create or replace function project_trash_put(p_id text, p_events text[], p_finance text[], p_worklog text[]) returns uuid
language plpgsql volatile security definer set search_path = public as $$
declare
  ws uuid := my_ws();
  row_ projects;
  kept jsonb;
  t uuid;
begin
  if ws is null or not is_admin() then raise exception 'administrators only' using errcode = '42501'; end if;
  delete from project_trash where deleted_at < now() - interval '30 days';
  select * into row_ from projects where id = p_id and workspace_id = ws for update;
  if row_.id is null then return null; end if;
  kept := jsonb_build_object(
    'events', coalesce((select jsonb_agg(to_jsonb(e)) from events e where e.workspace_id = ws and e.id = any(coalesce(p_events, '{}'))), '[]'::jsonb),
    'finance', coalesce((select jsonb_agg(to_jsonb(f)) from finance f where f.workspace_id = ws and f.kind = 'tx' and f.id = any(coalesce(p_finance, '{}'))), '[]'::jsonb),
    'worklog', coalesce((select jsonb_agg(to_jsonb(w)) from worklog w where w.workspace_id = ws and w.id = any(coalesce(p_worklog, '{}'))), '[]'::jsonb));
  insert into project_trash (workspace_id, project_id, title, deleted_by, deleted_name, project, rows)
  values (ws, p_id, coalesce(row_.data ->> 'title', ''), auth.uid(), coalesce((select name from members where workspace_id = ws and user_id = auth.uid()), ''), to_jsonb(row_), kept)
  returning id into t;
  delete from events where workspace_id = ws and id = any(coalesce(p_events, '{}'));
  delete from finance where workspace_id = ws and kind = 'tx' and id = any(coalesce(p_finance, '{}'));
  delete from worklog where workspace_id = ws and id = any(coalesce(p_worklog, '{}'));
  delete from projects where id = p_id and workspace_id = ws;
  return t;
end $$;

-- and back, as it was. Its tie to a RoarMe group is not brought back: the group was let go when the project went
create or replace function project_trash_back(p_trash uuid) returns text
language plpgsql volatile security definer set search_path = public as $$
declare
  ws uuid := my_ws();
  t project_trash;
  p jsonb;
begin
  if ws is null or not is_admin() then raise exception 'administrators only' using errcode = '42501'; end if;
  select * into t from project_trash where id = p_trash and workspace_id = ws for update;
  if t.id is null then raise exception 'It is not in the trash any more.'; end if;
  p := t.project;
  if coalesce(p #>> '{data,roarme,room}', '') <> '' then p := jsonb_set(p, '{data,roarme}', jsonb_build_object('unlinked', now())); end if;
  insert into projects select * from jsonb_populate_record(null::projects, p) on conflict (id) do nothing;
  insert into events select * from jsonb_populate_recordset(null::events, t.rows -> 'events') on conflict (id) do nothing;
  insert into finance select * from jsonb_populate_recordset(null::finance, t.rows -> 'finance') on conflict (id) do nothing;
  insert into worklog select * from jsonb_populate_recordset(null::worklog, t.rows -> 'worklog') on conflict (id) do nothing;
  delete from project_trash where id = t.id;
  return t.project_id;
end $$;

-- for good, before its 30 days
create or replace function project_trash_drop(p_trash uuid) returns void
language plpgsql volatile security definer set search_path = public as $$
begin
  if my_ws() is null or not is_admin() then raise exception 'administrators only' using errcode = '42501'; end if;
  delete from project_trash where id = p_trash and workspace_id = my_ws();
end $$;

revoke all on function project_trash_put(text, text[], text[], text[]), project_trash_back(uuid), project_trash_drop(uuid) from public, anon;
grant execute on function project_trash_put(text, text[], text[], text[]), project_trash_back(uuid), project_trash_drop(uuid) to authenticated;

-- emptied by itself after 30 days
do $$
begin
  if exists (select 1 from pg_extension where extname = 'pg_cron') then
    perform cron.schedule('project-trash-tidy', '20 3 * * *', $c$delete from public.project_trash where deleted_at < now() - interval '30 days'$c$);
  end if;
end $$;
notify pgrst, 'reload schema';
