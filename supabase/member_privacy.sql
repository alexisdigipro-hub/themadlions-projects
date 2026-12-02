-- A colleague's phone and birthday follow their own choice in the database too (full service, 2 Dec 2026).
-- Profile > "Who can see my phone and birthday" (profile.showPhone: 'everyone' or 'admins') was only kept by the
-- app; any member could read every colleague's phone and birthday straight from the API. Now the team is read through
-- team_members(), which leaves phone and birthday out of a profile set to 'admins' unless you are that person or an
-- administrator, and the members table no longer hands out the profile column directly (writing it is unchanged:
-- set_my_profile for your own, administrators through the table). Safe to run again.
-- Part 2 only after the hub that reads team_members() is live, or an open old tab cannot load the team.

-- part 1
create or replace function team_members() returns setof members
language sql stable security definer set search_path = public as $$
  select m.workspace_id, m.user_id, m.name, m.email, m.role, m.permissions, m.project_access, m.active, m.created_at,
    case when m.user_id = auth.uid() or is_admin() or coalesce(m.profile ->> 'showPhone', 'everyone') <> 'admins'
      then coalesce(m.profile, '{}'::jsonb)
      else coalesce(m.profile, '{}'::jsonb) - 'phone' - 'birthday' end
  from members m where m.workspace_id = my_ws()
$$;
revoke all on function team_members() from public, anon;
grant execute on function team_members() to authenticated;

-- part 2
revoke select on members from anon, authenticated;
grant select (workspace_id, user_id, name, email, role, permissions, project_access, active, created_at) on members to authenticated;
