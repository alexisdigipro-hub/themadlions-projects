-- ID sheets taken out of the hub completely (Alex, 1 Dec 2026: "delete IDs entirely, and whatever room it takes").
-- The tables go; is_id_sheet_file stays as a function that always says no, because the pcloud Edge Function
-- still asks it before handing out a file. The one picture is in pCloud at /TML HUB/ID sheets (delete the
-- folder there by hand). Safe to run again.
drop table if exists id_sheets cascade;
drop table if exists id_people cascade;
create or replace function is_id_sheet_file(p_fileid bigint) returns boolean
  language sql stable security definer set search_path = public as $$ select false $$;
update members set permissions = permissions - 'idsheets' where permissions ? 'idsheets';
