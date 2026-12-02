-- The company library follows each module's permission in the database too (full service, 2 Dec 2026).
-- Until now any member of the workspace could read every row of `library` straight from the API, whatever the app
-- showed them: the address book (names, phones, emails, agents, notes), locations, drives, equipment and general tasks,
-- even with Contacts / Locations / Drives set to "none". And anyone who could edit any module could change or delete
-- any of those rows. Now: reading a kind needs view on its module, writing needs edit on it. Administrators keep all
-- (my_perm gives them 'edit'). Safe to run again.
create or replace function library_module(k text) returns text
language sql immutable set search_path = public as $$
  select case k when 'contact' then 'contacts' when 'location' then 'locations' when 'drive' then 'drives'
    when 'gear' then 'gear' when 'task' then 'tasks' else 'contacts' end
$$;

drop policy if exists library_select on library;
drop policy if exists library_write on library;
create policy library_select on library for select to authenticated
  using (workspace_id = my_ws() and my_perm(library_module(kind)) in ('view', 'edit'));
create policy library_write on library for all to authenticated
  using (workspace_id = my_ws() and my_perm(library_module(kind)) = 'edit')
  with check (workspace_id = my_ws() and my_perm(library_module(kind)) = 'edit');
