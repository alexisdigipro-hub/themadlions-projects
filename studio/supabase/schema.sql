-- RoarSet's tables, in RoarMe's Supabase project (bzmjhbnwhdwmncxkqkdl), where the Roar Account lives (Alex, 12 Dec
-- 2026: "sign in with my own account", Roar Account). Every name starts with roarset_ and nothing here touches roar_*
-- or any other app's tables. Safe to run again.
-- A studio is one subscription: its plan sets the seats, the payer (owner) invites members by email,
-- and every project belongs to one studio. Plan, status and Stripe ids are written only by the server
-- (the payment webhook, with the service role), never by the app.

create table if not exists public.roarset_studios (
  id uuid primary key default gen_random_uuid(),
  name text not null default 'My studio',
  owner uuid not null references auth.users(id) on delete cascade,
  plan text not null default 'crew' check (plan in ('crew','team','studio','unlimited')),
  status text not null default 'trialing' check (status in ('trialing','active','past_due','canceled')),
  trial_ends timestamptz default now() + interval '14 days',
  stripe_customer text,
  stripe_subscription text,
  created_at timestamptz not null default now()
);

create table if not exists public.roarset_members (
  id uuid primary key default gen_random_uuid(),
  studio_id uuid not null references public.roarset_studios(id) on delete cascade,
  email text not null,
  user_id uuid references auth.users(id) on delete set null,
  name text,
  role text not null default 'member' check (role in ('owner','admin','member')),
  status text not null default 'invited' check (status in ('invited','active','removed')),
  created_at timestamptz not null default now(),
  unique (studio_id, email)
);
-- one live studio per email
create unique index if not exists roarset_members_one_studio on public.roarset_members (email) where status <> 'removed';

create table if not exists public.roarset_projects (
  id uuid primary key default gen_random_uuid(),
  studio_id uuid not null references public.roarset_studios(id) on delete cascade,
  data jsonb not null default '{}'::jsonb,
  created_by uuid default auth.uid(),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create index if not exists roarset_projects_studio on public.roarset_projects (studio_id);

-- helpers (security definer, so the policies do not call themselves)
create or replace function public.roarset_my_studio() returns uuid language sql stable security definer set search_path = public as $$
  select studio_id from public.roarset_members where user_id = auth.uid() and status = 'active' limit 1
$$;
create or replace function public.roarset_is_manager(target uuid) returns boolean language sql stable security definer set search_path = public as $$
  select exists (select 1 from public.roarset_members where studio_id = target and user_id = auth.uid() and status = 'active' and role in ('owner','admin'))
$$;
create or replace function public.roarset_seats(plan text) returns int language sql immutable as $$
  select case plan when 'crew' then 3 when 'team' then 6 when 'studio' then 9 else null end
$$;

-- After sign up / sign in: take up an invitation waiting for this email, or start a studio of one's own.
create or replace function public.roarset_join_or_start(studio_name text, want_plan text) returns uuid
language plpgsql security definer set search_path = public as $$
declare me uuid := auth.uid(); my_email text; sid uuid; nm text;
begin
  if me is null then raise exception 'Not signed in'; end if;
  select email, coalesce(raw_user_meta_data->>'name', split_part(email,'@',1)) into my_email, nm from auth.users where id = me;
  select studio_id into sid from roarset_members where user_id = me and status = 'active' limit 1;
  if sid is not null then return sid; end if;
  update roarset_members set user_id = me, status = 'active', name = nm where lower(email) = lower(my_email) and status = 'invited' returning studio_id into sid;
  if sid is not null then return sid; end if;
  insert into roarset_studios (name, owner, plan) values (coalesce(nullif(trim(studio_name),''), split_part(nm,' ',1) || '''s studio'), me,
    case when want_plan in ('crew','team','studio','unlimited') then want_plan else 'crew' end) returning id into sid;
  insert into roarset_members (studio_id, email, user_id, name, role, status) values (sid, lower(my_email), me, nm, 'owner', 'active');
  return sid;
end $$;

-- Invite by email, within the plan's seats.
create or replace function public.roarset_invite(target uuid, member_email text) returns void
language plpgsql security definer set search_path = public as $$
declare cap int; used int; em text := lower(trim(member_email));
begin
  if not roarset_is_manager(target) then raise exception 'Only the owner can invite'; end if;
  select roarset_seats(plan) into cap from roarset_studios where id = target;
  select count(*) into used from roarset_members where studio_id = target and status <> 'removed';
  if cap is not null and used >= cap then raise exception 'All % seats are taken. Move to a bigger plan to invite more.', cap; end if;
  -- someone who only ever opened RoarSet on their own (a studio of one, no projects) moves over; anyone else stays put
  delete from roarset_studios s where s.id in (select m.studio_id from roarset_members m where m.email = em and m.status <> 'removed' and m.role = 'owner' and m.studio_id <> target)
    and not exists (select 1 from roarset_projects p where p.studio_id = s.id)
    and (select count(*) from roarset_members m2 where m2.studio_id = s.id and m2.status <> 'removed') = 1;
  if exists (select 1 from roarset_members where email = em and status <> 'removed' and studio_id <> target) then raise exception 'This email already works in another studio.'; end if;
  if exists (select 1 from roarset_members where email = em and status <> 'removed' and studio_id = target) then raise exception 'This email is already in the studio.'; end if;
  insert into roarset_members (studio_id, email, status) values (target, em, 'invited')
    on conflict (studio_id, email) do update set status = 'invited', user_id = null;
  update roarset_members set user_id = u.id, status = 'active', name = coalesce(u.raw_user_meta_data->>'name', split_part(u.email,'@',1))
    from auth.users u where roarset_members.studio_id = target and roarset_members.email = em and lower(u.email) = em;
end $$;

alter table public.roarset_studios enable row level security;
alter table public.roarset_members enable row level security;
alter table public.roarset_projects enable row level security;

drop policy if exists roarset_studios_read on public.roarset_studios;
create policy roarset_studios_read on public.roarset_studios for select using (id = roarset_my_studio());
drop policy if exists roarset_studios_rename on public.roarset_studios;
create policy roarset_studios_rename on public.roarset_studios for update using (roarset_is_manager(id)) with check (roarset_is_manager(id));
-- only the name may change from the app; plan, status and Stripe stay with the server
revoke update on public.roarset_studios from authenticated;
grant update (name) on public.roarset_studios to authenticated;

drop policy if exists roarset_members_read on public.roarset_members;
create policy roarset_members_read on public.roarset_members for select using (studio_id = roarset_my_studio());
drop policy if exists roarset_members_remove on public.roarset_members;
create policy roarset_members_remove on public.roarset_members for update using (roarset_is_manager(studio_id) and role <> 'owner') with check (roarset_is_manager(studio_id));
-- from the app a member row only changes its status (removed); invitations go through roarset_invite
revoke insert, update, delete on public.roarset_members from authenticated, anon;
grant update (status) on public.roarset_members to authenticated;
revoke insert, delete on public.roarset_studios from authenticated, anon;
revoke all on public.roarset_studios, public.roarset_members, public.roarset_projects from anon;

drop policy if exists roarset_projects_all on public.roarset_projects;
create policy roarset_projects_all on public.roarset_projects for all using (studio_id = roarset_my_studio()) with check (studio_id = roarset_my_studio());

revoke execute on function public.roarset_join_or_start(text, text), public.roarset_invite(uuid, text) from public, anon;
grant execute on function public.roarset_join_or_start(text, text) to authenticated;
grant execute on function public.roarset_invite(uuid, text) to authenticated;
