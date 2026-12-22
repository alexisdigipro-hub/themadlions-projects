-- The budget's amounts only reach those with Budget (Alex, 22 Dec 2026: "1"). A project is one document, and everyone who
-- could open the project was sent the whole of it, amounts too, even where the app showed no Budget. From here on the
-- table itself opens only to administrators and to members with Budget view or edit; the others read and save their
-- projects through two functions that leave the amounts out (their own lines stay whole). Needs access_until.sql,
-- share_access.sql and project_guard.sql. BEFORE it: the hub's new version live, and the Edge Function pcloud of the same
-- day deployed (it reads a member's project through project_docs). Safe to run again.
-- To take it back: create policy projects_select as in schema.sql.

create or replace function sees_budget() returns boolean
language sql stable security definer set search_path = public as $$
  select is_admin() or coalesce(my_perm('budget'), 'none') in ('view', 'edit')
$$;

-- a project's document as this person may have it
create or replace function project_seen(d jsonb) returns jsonb
language sql stable security definer set search_path = public as $$
  select case when sees_budget() or jsonb_typeof(d -> 'budget') is distinct from 'object' then d
  else jsonb_set(d, '{budget}', jsonb_build_object(
    'currency', coalesce(d #> '{budget,currency}', '"EUR"'::jsonb),
    'lines', coalesce((
      select jsonb_agg(case
        when coalesce(l ->> 'memberId', '') = auth.uid()::text or coalesce(l #>> '{receipt,addedBy}', '') = auth.uid()::text then l
        else (select coalesce(jsonb_object_agg(k, v), '{}'::jsonb) from jsonb_each(l) x(k, v)
              where k in ('id', 'kind', 'category', 'finCat', 'description', 'vendor', 'memberId', 'contactId', 'locationId', 'gearId', 'date', 'reimburse'))
          || jsonb_build_object('priced', coalesce(nullif(l ->> 'estimate', ''), nullif(l ->> 'rate', ''), '0') <> '0')
        end order by n)
      from jsonb_array_elements(case when jsonb_typeof(d #> '{budget,lines}') = 'array' then d #> '{budget,lines}' else '[]'::jsonb end) with ordinality q(l, n)), '[]'::jsonb)))
  end
$$;

create or replace function project_docs(p_ids text[] default null) returns table (id text, data jsonb, updated_at timestamptz)
language sql stable security definer set search_path = public as $$
  select p.id, project_seen(p.data), p.updated_at from projects p
  where p.workspace_id = my_ws() and can_view_project(p.id) and (p_ids is null or p.id = any(p_ids))
$$;

-- a save by someone without Budget: the rights of projects_update / projects_insert, and what project_guard.sql keeps.
-- Null when the row moved on meanwhile (or, for a new one, is there already): the app reads it again and joins the two
create or replace function project_save(p_id text, p_data jsonb, p_ver timestamptz default null) returns timestamptz
language plpgsql volatile security definer set search_path = public as $$
declare
  ws uuid := my_ws();
  old_ projects;
  nd jsonb := p_data;
  k text;
  v timestamptz;
begin
  if ws is null or not can_edit_any() or jsonb_typeof(p_data) is distinct from 'object' then raise exception 'no right to change this project' using errcode = '42501'; end if;
  if p_ver is null then
    if not sees_budget() and jsonb_typeof(nd -> 'budget') = 'object' then nd := jsonb_set(nd, '{budget,lines}', '[]'::jsonb) #- '{budget,cap}'; end if;
    insert into projects (id, workspace_id, data) values (p_id, ws, nd) on conflict (id) do nothing returning updated_at into v;
    return v;
  end if;
  if not can_edit_project(p_id) then raise exception 'no right to change this project' using errcode = '42501'; end if;
  select * into old_ from projects where id = p_id and workspace_id = ws for update;
  if old_.id is null or old_.updated_at <> p_ver then return null; end if;
  if not is_admin() then
    if coalesce(my_perm('budget'), 'none') <> 'edit' then nd := case when old_.data ? 'budget' then jsonb_set(nd, '{budget}', old_.data -> 'budget') else nd - 'budget' end; end if;
    foreach k in array array['chatExcluded', 'chatMembers', 'roarme'] loop
      nd := case when old_.data ? k then jsonb_set(nd, array[k], old_.data -> k) else nd - k end;
    end loop;
  end if;
  update projects set data = nd where id = p_id and workspace_id = ws returning updated_at into v;
  return v;
end $$;

-- "this project changed", with nothing of it: what the live line tells those who may not read the table
create table if not exists project_pulse (
  id text primary key references projects(id) on delete cascade,
  workspace_id uuid not null,
  updated_at timestamptz
);
alter table project_pulse enable row level security;
drop policy if exists project_pulse_read on project_pulse;
create policy project_pulse_read on project_pulse for select to authenticated using (workspace_id = my_ws() and can_view_project(id));
revoke all on project_pulse from anon, authenticated;
grant select on project_pulse to authenticated;

create or replace function project_beat() returns trigger
language plpgsql security definer set search_path = public as $$
begin
  insert into project_pulse (id, workspace_id, updated_at) values (new.id, new.workspace_id, new.updated_at)
  on conflict (id) do update set workspace_id = excluded.workspace_id, updated_at = excluded.updated_at;
  return null;
end $$;
drop trigger if exists projects_beat on projects;
create trigger projects_beat after insert or update on projects for each row execute function project_beat();
insert into project_pulse (id, workspace_id, updated_at) select id, workspace_id, updated_at from projects
on conflict (id) do update set updated_at = excluded.updated_at;

revoke all on function sees_budget(), project_seen(jsonb), project_docs(text[]), project_save(text, jsonb, timestamptz), project_beat() from public, anon;
grant execute on function sees_budget(), project_docs(text[]), project_save(text, jsonb, timestamptz) to authenticated;
revoke execute on function project_seen(jsonb), project_beat() from authenticated;

do $$
begin
  if not exists (select 1 from pg_publication_tables where pubname = 'supabase_realtime' and tablename = 'project_pulse') then
    alter publication supabase_realtime add table project_pulse;
  end if;
end $$;

-- last: the table closes to those without Budget
drop policy if exists projects_select on projects;
create policy projects_select on projects for select using (workspace_id = my_ws() and can_view_project(id) and sees_budget());
notify pgrst, 'reload schema';
