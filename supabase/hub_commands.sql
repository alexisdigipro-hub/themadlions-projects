-- THEMADLIONS Projects · ready commands for Claude (Alex, 24 Dec 2026: "more direct communication, access and management
-- of the hub" from his Claude project). Claude calls them through the Supabase connector: select hubcmd.help();
-- Safe to run again. Nothing in the app uses them.
--   They live in their own schema, which the hub's API does not serve, and nobody but the database's owner may call them:
--   no member, no visitor and no share link can reach them.
--   Reading commands change nothing. Every changing command takes p_go: left out it only shows what it would do; with
--   p_go => true it writes, one row at a time under a lock, and leaves a line in the activity log.
--   There is no command that deletes or that sends an email.
--   The rules are the app's own, copied from src/lib (budget.js, finance.js, invoice.js, invoiceDue.js, statement.js,
--   shootDays.js, autoTasks.js), PaymentModal.jsx recordPayment and Finance.jsx projRows: change them here too.

create schema if not exists hubcmd;
revoke all on schema hubcmd from public, anon, authenticated;

-- ---------- small helpers ----------
create or replace function hubcmd.norm(x text) returns text language sql immutable set search_path = pg_catalog as $$
  select btrim(regexp_replace(replace(lower(regexp_replace(normalize(coalesce(x, ''), NFD), '[\u0300-\u036f]', '', 'g')), 'ς', 'σ'), '\s+', ' ', 'g'))
$$;
-- every word of q is somewhere in hay, whatever the accents and capitals
create or replace function hubcmd.hit(hay text, q text) returns boolean language sql immutable set search_path = pg_catalog as $$
  select not exists (select 1 from regexp_split_to_table(hubcmd.norm(q), ' ') w where w <> '' and position(w in hubcmd.norm(hay)) = 0)
$$;
create or replace function hubcmd.num(x text) returns numeric language sql immutable set search_path = pg_catalog as $$
  select case when x ~ '^\s*-?(\d+(\.\d*)?|\.\d+)([eE][-+]?\d+)?\s*$' then x::numeric else 0 end
$$;
create or replace function hubcmd.arr(x jsonb) returns jsonb language sql immutable set search_path = pg_catalog as $$
  select case when jsonb_typeof(x) = 'array' then x else '[]'::jsonb end
$$;
create or replace function hubcmd.uid() returns text language sql volatile set search_path = pg_catalog as $$
  select substr(replace(gen_random_uuid()::text, '-', ''), 1, 12)
$$;
create or replace function hubcmd.today() returns text language sql stable set search_path = pg_catalog as $$
  select to_char(now() at time zone 'Europe/Athens', 'YYYY-MM-DD')
$$;
create or replace function hubcmd.iso() returns text language sql stable set search_path = pg_catalog as $$
  select to_char(now() at time zone 'UTC', 'YYYY-MM-DD"T"HH24:MI:SS.MS"Z"')
$$;
-- a real date written YYYY-MM-DD, or an error that says so
create or replace function hubcmd.day(x text) returns text language plpgsql immutable set search_path = pg_catalog as $$
begin
  if x !~ '^\d{4}-\d{2}-\d{2}$' then raise exception 'A date is written YYYY-MM-DD, not "%".', x; end if;
  return to_char(to_date(x, 'YYYY-MM-DD'), 'YYYY-MM-DD');
end $$;
create or replace function hubcmd.ws() returns uuid language sql stable set search_path = pg_catalog as $$
  select id from public.workspaces order by created_at limit 1
$$;
create or replace function hubcmd.log(p_action text, p_target text, p_name text, p_project text, p_detail text) returns void
language sql volatile set search_path = pg_catalog as $$
  insert into public.activity (workspace_id, user_id, user_name, action, target, target_name, project_id, detail)
  select hubcmd.ws(), m.user_id, m.name || ' · Claude', p_action, p_target, p_name, nullif(p_project, ''), p_detail
  from public.members m where m.workspace_id = hubcmd.ws() and m.role = 'admin' and m.active order by m.created_at limit 1
$$;

-- one project, from its id, its code, or words of its title, artist or client; several that fit are named, never guessed
create or replace function hubcmd.pid(q text) returns text language plpgsql stable set search_path = pg_catalog as $$
declare ids text[]; names text;
begin
  if hubcmd.norm(q) = '' then raise exception 'Which project?'; end if;
  select array_agg(id) into ids from public.projects where id = q or lower(data ->> 'code') = lower(btrim(q));
  if ids is null then select array_agg(id) into ids from public.projects where hubcmd.norm(data ->> 'title') = hubcmd.norm(q); end if;
  if ids is null then
    select array_agg(id) into ids from public.projects where hubcmd.hit(concat_ws(' ', data ->> 'title', data ->> 'artist', data ->> 'shortTitle', data ->> 'client'), q);
  end if;
  if ids is null then raise exception 'No project fits "%".', q; end if;
  if cardinality(ids) > 1 then
    select string_agg(n, '; ') into names from (select format('%s [%s] %s', data ->> 'title', coalesce(nullif(data ->> 'code', ''), id), data ->> 'startDate') n from public.projects where id = any(ids) order by data ->> 'startDate' desc limit 15) x;
    raise exception '% projects fit "%": %', cardinality(ids), q, names;
  end if;
  return ids[1];
end $$;
-- one teammate, the same way
create or replace function hubcmd.person(q text) returns public.members language plpgsql stable set search_path = pg_catalog as $$
declare r public.members; n int; names text;
begin
  select count(*), string_agg(name, '; ') into n, names from public.members where active and hubcmd.hit(name, q);
  if n <> 1 or hubcmd.norm(q) = '' then raise exception '% teammates fit "%". %', n, q, coalesce(names, ''); end if;
  select * into r from public.members where active and hubcmd.hit(name, q);
  return r;
end $$;

-- ---------- money, as the app counts it ----------
create or replace function hubcmd.line_est(l jsonb) returns numeric language sql immutable set search_path = pg_catalog as $$
  select case when coalesce(l ->> 'estimate', '') <> '' then hubcmd.num(l ->> 'estimate') else hubcmd.num(l ->> 'qty') * hubcmd.num(l ->> 'rate') end
$$;
create or replace function hubcmd.line_paid(l jsonb) returns numeric language sql immutable set search_path = pg_catalog as $$
  select coalesce(sum(hubcmd.num(p ->> 'amount')), 0) from jsonb_array_elements(hubcmd.arr(l -> 'payments')) p
$$;
create or replace function hubcmd.line_balance(l jsonb) returns numeric language sql immutable set search_path = pg_catalog as $$
  select greatest(0, hubcmd.line_est(l) - hubcmd.line_paid(l))
$$;
create or replace function hubcmd.payee(l jsonb) returns text language sql immutable set search_path = pg_catalog as $$
  select coalesce(nullif(btrim(l ->> 'vendor'), ''), case when position(' | ' in l ->> 'description') > 0 then btrim(substr(l ->> 'description', position(' | ' in l ->> 'description') + 3)) end, '')
$$;
-- a teammate marked their own fee paid and the company holds no payment yet: to confirm, not owed
create or replace function hubcmd.claimed(l jsonb) returns boolean language sql stable set search_path = pg_catalog as $$
  select coalesce(l ->> 'memberId', '') <> '' and jsonb_array_length(hubcmd.arr(l -> 'payments')) = 0
    and exists (select 1 from public.worklog w where w.data ->> 'budgetLineId' = l ->> 'id' and w.data ->> 'status' = 'paid')
$$;
create or replace function hubcmd.inv_total(d jsonb) returns numeric language sql immutable set search_path = pg_catalog as $$
  select coalesce(sum(case when coalesce(l ->> 'qty', '') = '' then 1 else hubcmd.num(l ->> 'qty') end * hubcmd.num(l ->> 'unitPrice')), 0) * (1 + greatest(hubcmd.num(d ->> 'vatPct'), 0) / 100)
  from jsonb_array_elements(hubcmd.arr(d -> 'lines')) l
$$;
-- what an invoice still waits for: nothing when paid or a draft
create or replace function hubcmd.inv_open(d jsonb) returns numeric language sql immutable set search_path = pg_catalog as $$
  select case when d ->> 'status' in ('paid', 'draft') then 0 else round(hubcmd.inv_total(d) - hubcmd.num(d ->> 'paidPart'), 2) end
$$;
-- a project's money (Finance > Projects)
create or replace function hubcmd.money(p_id text) returns jsonb language sql stable set search_path = pg_catalog as $$
  with p as (select data from public.projects where id = p_id),
  l as (select x, hubcmd.claimed(x) c from p, jsonb_array_elements(hubcmd.arr(p.data #> '{budget,lines}')) x where coalesce(x ->> 'txId', '') = '' and coalesce(x ->> 'category', '') <> 'Contingency'),
  t as (select data d, hubcmd.num(data ->> 'net') net from public.finance where kind = 'tx' and data ->> 'projectId' = p_id),
  s as (select
    greatest((select hubcmd.num(data #>> '{budget,cap}') from p), (select coalesce(sum(net), 0) from t where d ->> 'type' = 'income' and d ->> 'status' <> 'quoted')) fee,
    (select coalesce(sum(net), 0) from t where d ->> 'type' = 'income' and d ->> 'status' = 'paid') collected,
    (select coalesce(sum(greatest(hubcmd.line_est(x), case when c then hubcmd.line_est(x) else hubcmd.line_paid(x) end)), 0) from l) + (select coalesce(sum(net), 0) from t where d ->> 'type' = 'expense' and coalesce(d ->> 'budgetLineId', '') = '') costs,
    (select coalesce(sum(case when c then 0 else hubcmd.line_balance(x) end), 0) from l) + (select coalesce(sum(net), 0) from t where d ->> 'type' = 'expense' and coalesce(d ->> 'budgetLineId', '') = '' and d ->> 'status' <> 'paid') to_pay)
  select jsonb_build_object('fee', fee, 'collected', collected, 'to_collect', greatest(0, fee - collected), 'costs', costs, 'to_pay', to_pay, 'profit', fee - costs) from s
$$;

-- ---------- reading ----------
create or replace function hubcmd.events(p_from text default null, p_to text default null, p_project text default null) returns jsonb
language plpgsql stable set search_path = pg_catalog as $$
declare a text := coalesce(p_from, hubcmd.today()); b text; pr text := case when p_project is not null then hubcmd.pid(p_project) end;
begin
  b := coalesce(p_to, case when pr is null then to_char(a::date + 30, 'YYYY-MM-DD') else '9999-12-31' end);
  if p_from is null and pr is not null then a := '0000-01-01'; end if;
  return (select coalesce(jsonb_agg(jsonb_strip_nulls(jsonb_build_object('id', e.id, 'date', e.data ->> 'date', 'end_date', nullif(e.data ->> 'endDate', ''), 'time', nullif(concat_ws('-', nullif(e.data ->> 'start', ''), nullif(e.data ->> 'end', '')), ''),
      'title', e.data ->> 'title', 'calendar', coalesce(ty.t ->> 'label', e.data ->> 'type'), 'project', p.data ->> 'title', 'place', nullif(e.data ->> 'locationText', ''), 'notes', nullif(e.data ->> 'notes', ''))) order by e.data ->> 'date', e.data ->> 'start'), '[]')
    from public.events e left join public.projects p on p.id = e.project_id
    left join lateral (select t from public.workspaces w, jsonb_array_elements(hubcmd.arr(w.settings -> 'eventTypes')) t where t ->> 'key' = e.data ->> 'type' limit 1) ty on true
    where e.data ->> 'date' <= b and coalesce(nullif(e.data ->> 'endDate', ''), e.data ->> 'date') >= a and (pr is null or e.project_id = pr));
end $$;

create or replace function hubcmd.tasks(p_who text default null, p_done boolean default false, p_q text default null) returns jsonb
language sql stable set search_path = pg_catalog as $$
  with t as (
    select data d, '' pid, '' title from public.library where kind = 'task'
    union all select x, p.id, p.data ->> 'title' from public.projects p, jsonb_array_elements(hubcmd.arr(p.data -> 'tasks')) x)
  select coalesce(jsonb_agg(jsonb_strip_nulls(jsonb_build_object('id', d ->> 'id', 'title', d ->> 'title', 'who', nullif(d ->> 'assignee', ''), 'due', nullif(d ->> 'due', ''),
      'late', case when d ->> 'due' <> '' and d ->> 'due' < hubcmd.today() and d ->> 'status' <> 'done' then true end,
      'status', coalesce(st.s ->> 'label', d ->> 'status'), 'priority', nullif(d ->> 'priority', 'normal'), 'list', d #>> '{listInfo,name}', 'project', nullif(title, ''), 'notes', nullif(left(d ->> 'notes', 300), '')))
      order by nullif(d ->> 'due', '') nulls last, d ->> 'createdAt'), '[]')
  from t left join lateral (select s from public.workspaces w, jsonb_array_elements(hubcmd.arr(w.settings -> 'taskStatuses')) s where s ->> 'id' = d ->> 'status' limit 1) st on true
  where not d ? 'deletedAt' and (d ->> 'status' = 'done') = p_done and (p_who is null or hubcmd.hit(d ->> 'assignee', p_who)) and (p_q is null or hubcmd.hit(concat_ws(' ', d ->> 'title', d ->> 'notes', title), p_q))
$$;

create or replace function hubcmd.projects(p_q text default '', p_status text default null, p_year text default null, p_limit int default 40) returns jsonb
language sql stable set search_path = pg_catalog as $$
  select coalesce(jsonb_agg(x), '[]') from (
    select id, data ->> 'code' code, data ->> 'title' title, data ->> 'client' client, data ->> 'category' category, data ->> 'status' status, data ->> 'startDate' shoot
    from public.projects
    where hubcmd.hit(concat_ws(' ', data ->> 'title', data ->> 'artist', data ->> 'client', data ->> 'code', data ->> 'category'), p_q)
      and (p_status is null or (lower(p_status) = 'active' and data ->> 'status' <> 'Delivered') or lower(data ->> 'status') = lower(p_status))
      and (p_year is null or left(data ->> 'startDate', 4) = p_year)
    order by data ->> 'startDate' desc nulls last limit p_limit) x
$$;

create or replace function hubcmd.project(q text) returns jsonb language plpgsql stable set search_path = pg_catalog as $$
declare i text := hubcmd.pid(q);
begin
  return (select jsonb_build_object('id', i, 'code', d ->> 'code', 'title', d ->> 'title', 'artist', d ->> 'artist', 'client', d ->> 'client', 'director', d ->> 'director', 'producer', d ->> 'producer',
      'category', d ->> 'category', 'status', d ->> 'status', 'shoot', d ->> 'startDate', 'end', d ->> 'endDate', 'locked', coalesce((d ->> 'frozen')::boolean, false), 'notes', left(d ->> 'notes', 1500),
      'link', 'https://hub.themadlions.com/#/p/' || i, 'money', hubcmd.money(i), 'calendar', hubcmd.events(p_project => i),
      'locations', (select coalesce(jsonb_agg(x ->> 'name'), '[]') from jsonb_array_elements(hubcmd.arr(d -> 'locations')) x),
      'people', (select coalesce(jsonb_agg(concat_ws(' · ', x ->> 'name', nullif(x ->> 'role', ''))), '[]') from jsonb_array_elements(hubcmd.arr(d -> 'contacts')) x),
      'open_tasks', (select count(*) from jsonb_array_elements(hubcmd.arr(d -> 'tasks')) x where x ->> 'status' <> 'done' and not x ? 'deletedAt'),
      'counts', jsonb_build_object('scenes', jsonb_array_length(hubcmd.arr(d -> 'scenes')), 'shots', jsonb_array_length(hubcmd.arr(d -> 'shots')), 'budget_lines', jsonb_array_length(hubcmd.arr(d #> '{budget,lines}')), 'songs', jsonb_array_length(hubcmd.arr(d #> '{music,tracks}'))))
    from (select data d from public.projects where id = i) p);
end $$;

create or replace function hubcmd.budget(q text) returns jsonb language plpgsql stable set search_path = pg_catalog as $$
declare i text := hubcmd.pid(q);
begin
  return (select jsonb_build_object('project', data ->> 'title', 'money', hubcmd.money(i), 'lines', (select coalesce(jsonb_agg(jsonb_strip_nulls(jsonb_build_object('line', l ->> 'id', 'category', l ->> 'category', 'what', l ->> 'description', 'payee', nullif(hubcmd.payee(l), ''),
      'agreed', hubcmd.line_est(l), 'paid', hubcmd.line_paid(l), 'balance', hubcmd.line_balance(l), 'they_say_paid', case when hubcmd.claimed(l) then true end)) order by n), '[]')
      from jsonb_array_elements(hubcmd.arr(data #> '{budget,lines}')) with ordinality x(l, n))) from public.projects where id = i);
end $$;

-- what we still owe, by person or for one: open budget lines and teammates' own jobs that no line pays
create or replace function hubcmd.owed(p_who text default null) returns jsonb language sql stable set search_path = pg_catalog as $$
  with r as (
    select coalesce(nullif(coalesce(c.x ->> 'name', hubcmd.payee(l)), ''), m.name, l ->> 'description') who, p.data ->> 'title' project, p.id pid, l ->> 'id' line, l ->> 'description' what, hubcmd.line_balance(l) bal
    from public.projects p cross join lateral jsonb_array_elements(hubcmd.arr(p.data #> '{budget,lines}')) l
    left join lateral (select x from jsonb_array_elements(hubcmd.arr(p.data -> 'contacts')) x where x ->> 'id' = l ->> 'contactId' limit 1) c on true
    left join public.members m on m.user_id::text = l ->> 'memberId'
    where coalesce(l ->> 'txId', '') = '' and coalesce(l ->> 'category', '') <> 'Contingency' and hubcmd.line_balance(l) > 0 and not hubcmd.claimed(l) and coalesce(m.role, '') <> 'admin'
    union all
    select m.name, p.data ->> 'title', p.id, null, w.data ->> 'description', hubcmd.num(w.data ->> 'amount')
    from public.worklog w join public.members m on m.user_id = w.user_id left join public.projects p on p.id = w.data ->> 'projectId'
    where coalesce(w.data ->> 'budgetLineId', '') = '' and w.data ->> 'status' <> 'paid' and hubcmd.num(w.data ->> 'amount') > 0 and m.role <> 'admin' and coalesce(m.permissions ->> 'salaried', 'false') <> 'true')
  select jsonb_build_object('total', coalesce(sum(bal), 0), 'rows', coalesce(jsonb_agg(jsonb_strip_nulls(jsonb_build_object('who', who, 'project', project, 'project_id', pid, 'line', line, 'what', what, 'balance', bal)) order by who, project), '[]'))
  from r where p_who is null or hubcmd.hit(who, p_who)
$$;

-- p_show: unpaid (sent, not paid), due (to be paid within a week or late), draft, paid, all
create or replace function hubcmd.invoices(p_show text default 'unpaid', p_q text default '', p_year text default null, p_limit int default 60) returns jsonb
language sql stable set search_path = pg_catalog as $$
  with i as (select id, data d from public.finance where kind = 'invoice'
      and hubcmd.hit(concat_ws(' ', data ->> 'number', data #>> '{recipient,name}', data ->> 'projectTitle', (select string_agg(concat_ws(' ', l ->> 'description', l ->> 'project'), ' ') from jsonb_array_elements(hubcmd.arr(data -> 'lines')) l)), p_q)
      and (p_year is null or left(data ->> 'date', 4) = p_year)
      and case p_show when 'all' then true when 'unpaid' then data ->> 'status' not in ('paid', 'draft') when 'due' then data ->> 'status' <> 'paid' and coalesce(data ->> 'dueDate', '') <> '' and data ->> 'dueDate' <= to_char(hubcmd.today()::date + 7, 'YYYY-MM-DD') else data ->> 'status' = p_show end)
  select jsonb_build_object('count', (select count(*) from i), 'total', (select coalesce(round(sum(hubcmd.inv_total(d)), 2), 0) from i), 'unpaid', (select coalesce(sum(hubcmd.inv_open(d)), 0) from i),
    'rows', (select coalesce(jsonb_agg(x), '[]') from (select id, d ->> 'number' number, d #>> '{recipient,name}' client, d ->> 'date' date, d ->> 'dueDate' due, d ->> 'status' status, round(hubcmd.inv_total(d), 2) total, hubcmd.inv_open(d) open,
      (select string_agg(coalesce(nullif(btrim(l ->> 'project'), ''), l ->> 'description'), ', ') from jsonb_array_elements(hubcmd.arr(d -> 'lines')) l) for_ from i order by d ->> 'date' desc, d ->> 'number' desc limit p_limit) x))
$$;

-- a client's statement in short (Finance > Invoices > Statements): invoiced, received, balance, what is open
create or replace function hubcmd.client(q text) returns jsonb language plpgsql stable set search_path = pg_catalog as $$
declare c jsonb; n int; names text;
begin
  select count(*), string_agg(x ->> 'name', '; ') into n, names from public.finance f, jsonb_array_elements(hubcmd.arr(f.data -> 'invoiceClients')) x where f.kind = 'settings' and hubcmd.hit(x ->> 'name', q);
  if n > 1 then
    select x into c from public.finance f, jsonb_array_elements(hubcmd.arr(f.data -> 'invoiceClients')) x where f.kind = 'settings' and hubcmd.norm(x ->> 'name') = hubcmd.norm(q) limit 1;
  elsif n = 1 then
    select x into c from public.finance f, jsonb_array_elements(hubcmd.arr(f.data -> 'invoiceClients')) x where f.kind = 'settings' and hubcmd.hit(x ->> 'name', q);
  end if;
  if c is null then raise exception '% clients fit "%". %', n, q, coalesce(names, ''); end if;
  return (with i as (select data d from public.finance where kind = 'invoice' and data ->> 'date' <= hubcmd.today() and (data ->> 'clientId' = c ->> 'id'
        or coalesce(data ->> 'clientId', '') = '' and regexp_replace(lower(data #>> '{recipient,name}'), '[^a-z0-9α-ω]+', '', 'g') = regexp_replace(lower(c ->> 'name'), '[^a-z0-9α-ω]+', '', 'g'))),
      r as (select data d, hubcmd.num(data ->> 'amount') a from public.finance where kind = 'receipt' and data ->> 'clientId' = c ->> 'id' and data ->> 'date' <= hubcmd.today()),
      s as (select (select coalesce(sum(hubcmd.inv_total(d)), 0) from i) inv, (select coalesce(sum(a), 0) from r where coalesce(nullif(d ->> 'type', ''), 'payment') = 'payment') rec, (select coalesce(sum(a), 0) from r where coalesce(nullif(d ->> 'type', ''), 'payment') <> 'payment') adj)
    select jsonb_build_object('client', c ->> 'name', 'client_id', c ->> 'id', 'pays_in_months', c -> 'payMonths', 'invoiced', round(inv, 2), 'received', rec, 'adjusted', adj, 'balance', round(inv - rec - adj, 2),
      'last_payment', (select max(d ->> 'date') from r where coalesce(nullif(d ->> 'type', ''), 'payment') = 'payment'),
      'open_sum', (select coalesce(sum(hubcmd.inv_open(d)), 0) from i),
      'open', (select coalesce(jsonb_agg(jsonb_build_object('number', d ->> 'number', 'date', d ->> 'date', 'due', d ->> 'dueDate', 'open', hubcmd.inv_open(d), 'days', hubcmd.today()::date - (d ->> 'date')::date) order by d ->> 'date'), '[]') from i where hubcmd.inv_open(d) > 0.004)) from s);
end $$;

-- a word, anywhere in the hub; p_private also brings phones and emails of the contacts
create or replace function hubcmd.find(q text, p_private boolean default false) returns jsonb language plpgsql stable set search_path = pg_catalog as $$
begin
  if length(hubcmd.norm(q)) < 2 then raise exception 'What to look for?'; end if;
  return jsonb_strip_nulls(jsonb_build_object(
    'projects', nullif(hubcmd.projects(q, p_limit => 12), '[]'),
    'tasks', nullif(hubcmd.tasks(p_q => q), '[]'),
    'invoices', nullif(hubcmd.invoices('all', q, p_limit => 8) -> 'rows', '[]'),
    'contacts', (select jsonb_agg(jsonb_strip_nulls(jsonb_build_object('id', id, 'name', data ->> 'name', 'role', nullif(data ->> 'role', ''), 'kind', data ->> 'kind', 'phone', case when p_private then nullif(data ->> 'phone', '') end, 'email', case when p_private then nullif(data ->> 'email', '') end)))
      from public.library where kind = 'contact' and hubcmd.hit(concat_ws(' ', data ->> 'name', data ->> 'role', data ->> 'dept', data ->> 'tags', data ->> 'notes'), q)),
    'locations', (select jsonb_agg(jsonb_build_object('id', id, 'name', data ->> 'name', 'address', data ->> 'address', 'type', data ->> 'type')) from public.library where kind = 'location' and hubcmd.hit(concat_ws(' ', data ->> 'name', data ->> 'address', data ->> 'tags', data ->> 'notes'), q)),
    'drives', (select jsonb_agg(jsonb_build_object('drive', data ->> 'name', 'where', data ->> 'where', 'free', data ->> 'free', 'holds', (select left(string_agg(case when jsonb_typeof(x) = 'string' then x #>> '{}' else coalesce(x ->> 'title', x ->> 'name', x ->> 'label') end, ', '), 600) from jsonb_array_elements(hubcmd.arr(data -> 'items')) x where hubcmd.hit(x::text, q))))
      from public.library where kind = 'drive' and hubcmd.hit(concat_ws(' ', data ->> 'name', data ->> 'notes', data ->> 'items'), q)),
    'events', (select jsonb_agg(x) from (select data ->> 'date' date, data ->> 'title' title from public.events where hubcmd.hit(concat_ws(' ', data ->> 'title', data ->> 'locationText', data ->> 'notes'), q) order by 1 desc limit 8) x)));
end $$;

-- the hub at a glance
create or replace function hubcmd.brief() returns jsonb language sql stable set search_path = pg_catalog as $$
  select jsonb_build_object('today', hubcmd.today(), 'active_projects', hubcmd.projects('', 'active'), 'next_two_weeks', hubcmd.events(hubcmd.today(), to_char(hubcmd.today()::date + 14, 'YYYY-MM-DD')),
    'open_tasks', hubcmd.tasks(), 'invoices_unpaid', hubcmd.invoices('unpaid'), 'invoices_due', hubcmd.invoices('due') -> 'rows', 'we_owe', hubcmd.owed() -> 'total')
$$;

-- ---------- changing (p_go => true writes; without it only a preview) ----------
create or replace function hubcmd.shape(p_kind text, p_data jsonb, p_go boolean, p_note text default null) returns jsonb language sql immutable set search_path = pg_catalog as $$
  select jsonb_strip_nulls(jsonb_build_object('done', p_go, 'preview', case when not p_go then 'nothing was written; call again with p_go => true' end, 'what', p_kind, 'data', p_data, 'note', p_note))
$$;

create or replace function hubcmd.task_add(p_title text, p_who text default null, p_due text default null, p_list text default null, p_project text default null, p_notes text default '', p_priority text default 'normal', p_go boolean default false) returns jsonb
language plpgsql volatile set search_path = pg_catalog as $$
declare m public.members; li jsonb; pr text; d jsonb;
begin
  if btrim(coalesce(p_title, '')) = '' then raise exception 'The task needs a title.'; end if;
  if p_priority not in ('low', 'normal', 'high', 'urgent') then raise exception 'Priority: low, normal, high or urgent.'; end if;
  if p_who is not null then m := hubcmd.person(p_who); end if;
  if p_project is not null then pr := hubcmd.pid(p_project); end if;
  if p_list is not null then
    select x into li from public.workspaces w, jsonb_array_elements(hubcmd.arr(w.settings -> 'taskLists')) x where w.id = hubcmd.ws() and hubcmd.hit(x ->> 'name', p_list) limit 1;
    if li is null then raise exception 'No task list fits "%".', p_list; end if;
  end if;
  d := jsonb_build_object('id', hubcmd.uid(), 'title', btrim(p_title), 'notes', coalesce(p_notes, ''), 'assigneeId', coalesce(m.user_id::text, ''), 'assignee', coalesce(m.name, ''), 'dept', 'Production',
    'due', case when p_due is null then '' else hubcmd.day(p_due) end, 'priority', p_priority, 'status', 'todo', 'createdAt', hubcmd.iso(), 'doneAt', '')
    || case when li is null then '{}'::jsonb else jsonb_build_object('listId', li ->> 'id', 'listInfo', jsonb_build_object('name', li ->> 'name', 'color', li ->> 'color', 'icon', li ->> 'icon')) end;
  if p_go then
    if pr is null then insert into public.library (id, workspace_id, kind, data) values (d ->> 'id', hubcmd.ws(), 'task', d);
    else update public.projects set data = jsonb_set(jsonb_set(data, '{tasks}', hubcmd.arr(data -> 'tasks') || jsonb_build_array(d)), '{updatedAt}', to_jsonb(hubcmd.iso())) where id = pr; end if;
    perform hubcmd.log('created', 'task', d ->> 'title', pr, 'task');
  end if;
  return hubcmd.shape('new task', d || jsonb_strip_nulls(jsonb_build_object('project', (select data ->> 'title' from public.projects where id = pr))), p_go, case when m.user_id is not null then 'the assignee gets no pop-up notice from here' end);
end $$;

-- a task's status (by its id or its label), due date, person, title or notes
create or replace function hubcmd.task_set(p_id text, p_status text default null, p_due text default null, p_who text default null, p_title text default null, p_notes text default null, p_go boolean default false) returns jsonb
language plpgsql volatile set search_path = pg_catalog as $$
declare d jsonb; o jsonb; pr text; n int; st text; m public.members;
begin
  select data into o from public.library where id = p_id and kind = 'task' for update;
  if o is null then
    select p.id into pr from public.projects p where exists (select 1 from jsonb_array_elements(hubcmd.arr(p.data -> 'tasks')) x where x ->> 'id' = p_id);
    if pr is null then raise exception 'No task with id %.', p_id; end if;
    perform 1 from public.projects where id = pr for update;
    select x, i - 1 into o, n from public.projects p, jsonb_array_elements(p.data -> 'tasks') with ordinality t(x, i) where p.id = pr and x ->> 'id' = p_id;
  end if;
  d := o;
  if p_status is not null then
    select s ->> 'id' into st from public.workspaces w, jsonb_array_elements(hubcmd.arr(w.settings -> 'taskStatuses')) s where w.id = hubcmd.ws() and (s ->> 'id' = p_status or hubcmd.norm(s ->> 'label') = hubcmd.norm(p_status)) limit 1;
    if st is null then raise exception 'No task status "%".', p_status; end if;
    d := d || jsonb_build_object('status', st, 'doneAt', case when st <> 'done' then '' when o ->> 'status' = 'done' then coalesce(o ->> 'doneAt', '') else hubcmd.iso() end);
  end if;
  if p_due is not null then d := d || jsonb_build_object('due', case when p_due = '' then '' else hubcmd.day(p_due) end); end if;
  if p_who is not null then m := hubcmd.person(p_who); d := d || jsonb_build_object('assigneeId', m.user_id, 'assignee', m.name); end if;
  if p_title is not null then d := d || jsonb_build_object('title', p_title); end if;
  if p_notes is not null then d := d || jsonb_build_object('notes', p_notes); end if;
  if p_go then
    if pr is null then update public.library set data = d where id = p_id;
    else update public.projects set data = jsonb_set(jsonb_set(data, array['tasks', n::text], d), '{updatedAt}', to_jsonb(hubcmd.iso())) where id = pr; end if;
    perform hubcmd.log('updated', 'task', d ->> 'title', pr, 'task');
  end if;
  return hubcmd.shape('task', jsonb_build_object('before', o, 'after', d), p_go);
end $$;

-- p_type: a calendar's name as the hub shows it (TheMadLions, Pre Production, Boulevart, GiveUsAnHour, Personal) or its key
create or replace function hubcmd.event_add(p_title text, p_date text, p_type text default 'shoot', p_project text default null, p_end_date text default '', p_start text default '', p_end text default '', p_place text default '', p_notes text default '', p_go boolean default false) returns jsonb
language plpgsql volatile set search_path = pg_catalog as $$
declare d jsonb; ty text; pr text; me public.members; twin text;
begin
  select t ->> 'key' into ty from public.workspaces w, jsonb_array_elements(hubcmd.arr(w.settings -> 'eventTypes')) t where w.id = hubcmd.ws() and coalesce(t ->> 'removed', '') <> 'true' and t ->> 'key' <> 'unavailable' and (t ->> 'key' = p_type or hubcmd.norm(t ->> 'label') = hubcmd.norm(p_type)) limit 1;
  if ty is null then raise exception 'No calendar "%".', p_type; end if;
  if btrim(coalesce(p_title, '')) = '' then raise exception 'The event needs a title.'; end if;
  if p_start !~ '^(([01]\d|2[0-3]):[0-5]\d)?$' or p_end !~ '^(([01]\d|2[0-3]):[0-5]\d)?$' then raise exception 'A time is written HH:MM.'; end if;
  if p_end_date <> '' and hubcmd.day(p_end_date) < hubcmd.day(p_date) then raise exception 'It ends before it starts.'; end if;
  if p_project is not null then pr := hubcmd.pid(p_project); end if;
  select * into me from public.members where role = 'admin' and active order by created_at limit 1;
  d := jsonb_build_object('id', hubcmd.uid(), 'projectId', coalesce(pr, ''), 'type', ty, 'title', btrim(p_title), 'date', hubcmd.day(p_date), 'endDate', p_end_date, 'start', p_start, 'end', p_end, 'locationText', p_place, 'notes', p_notes,
    'personId', '', 'personName', '', 'createdBy', me.user_id, 'createdByName', me.name);
  select string_agg(data ->> 'title', '; ') into twin from public.events where data ->> 'date' <= greatest(d ->> 'date', p_end_date) and coalesce(nullif(data ->> 'endDate', ''), data ->> 'date') >= d ->> 'date';
  if p_go then
    insert into public.events (id, workspace_id, project_id, data) values (d ->> 'id', hubcmd.ws(), pr, d);
    perform hubcmd.log('created', 'event', d ->> 'title', pr, '');
  end if;
  return hubcmd.shape('new event', d, p_go, case when twin is not null then 'also on these days: ' || twin end);
end $$;

-- the project's shoot day in the Calendar (shootDays.js syncShootDay); works on rows already changed
create or replace function hubcmd.sync_shoot(p_id text, p_from text, p_to text) returns void language plpgsql volatile set search_path = pg_catalog as $$
declare e record; p jsonb; i int; k text;
begin
  if coalesce(p_to, '') = '' then return; end if;
  if p_to = coalesce(p_from, '') and exists (select 1 from public.events where project_id = p_id and data ->> 'type' = 'shoot') then return; end if;
  select data into p from public.projects where id = p_id for update;
  if not exists (select 1 from public.events where project_id = p_id and data ->> 'type' = 'shoot' and data ->> 'date' <= p_to and greatest(data ->> 'date', coalesce(data ->> 'endDate', '')) >= p_to) then
    select id, data into e from public.events where project_id = p_id and data ->> 'type' = 'shoot' and p_from <> '' and data ->> 'date' = p_from and greatest(data ->> 'date', coalesce(data ->> 'endDate', '')) = p_from limit 1 for update;
    if e.id is not null then
      update public.events set data = data || jsonb_build_object('date', p_to) || case when coalesce(data ->> 'endDate', '') <> '' then jsonb_build_object('endDate', p_to) else '{}'::jsonb end where id = e.id;
    else
      k := hubcmd.uid();
      insert into public.events (id, workspace_id, project_id, data) values (k, hubcmd.ws(), p_id, jsonb_build_object('id', k, 'projectId', p_id, 'type', 'shoot', 'title', 'Shoot day · ' || coalesce(nullif(p ->> 'title', ''), 'Project'), 'date', p_to, 'start', '', 'end', '', 'locationText', '', 'notes', ''));
    end if;
  end if;
  -- the ordino already filled in for the old date goes with it
  select n - 1 into i from jsonb_array_elements(hubcmd.arr(p -> 'shootingDays')) with ordinality x(d, n) where p_from <> '' and d ->> 'date' = p_from limit 1;
  if i is not null and not exists (select 1 from jsonb_array_elements(p -> 'shootingDays') d where d ->> 'date' = p_to) then
    update public.projects set data = jsonb_set(data, array['shootingDays', i::text, 'date'], to_jsonb(p_to)) where id = p_id;
  end if;
end $$;

create or replace function hubcmd.project_new(p_title text, p_shoot text default '', p_client text default '', p_artist text default '', p_category text default 'Music Video', p_status text default 'Development', p_notes text default '', p_go boolean default false) returns jsonb
language plpgsql volatile set search_path = pg_catalog as $$
declare d jsonb; w jsonb; k text := hubcmd.uid(); y text := left(hubcmd.today(), 4); pre text; nxt int; t jsonb; twin text; auto_ text;
begin
  if btrim(coalesce(p_title, '')) = '' then raise exception 'The project needs a title.'; end if;
  if p_category not in ('Music Video', 'Event', 'Editing', 'Ad', 'Trailer Spot', 'Visuals', 'IV', 'VidCast', 'TV Show', 'Other') then raise exception 'No category "%".', p_category; end if;
  if p_status not in ('Development', 'Pre-production', 'Production', 'Post-production', 'Delivered', 'On hold') then raise exception 'No status "%".', p_status; end if;
  if p_shoot <> '' then p_shoot := hubcmd.day(p_shoot); end if;
  if p_go then perform pg_advisory_xact_lock(hashtext('hubcmd.project_new')); end if;
  select settings into w from public.workspaces where id = hubcmd.ws();
  pre := btrim(coalesce(w ->> 'projectCodePrefix', 'TML'));
  select coalesce(max(substring(data ->> 'code' from '(\d+)$')::int), 0) + 1 into nxt from public.projects where data ->> 'code' ~* ('^' || regexp_replace(pre, '([^A-Za-z0-9])', '\\\1', 'g') || '-' || y || '-\d+$');
  select string_agg(data ->> 'title' || ' ' || (data ->> 'startDate'), '; ') into twin from public.projects where hubcmd.norm(data ->> 'title') = hubcmd.norm(p_title);
  d := jsonb_build_object('id', k, 'title', btrim(p_title), 'artist', p_artist, 'shortTitle', '', 'category', p_category, 'status', p_status, 'client', p_client, 'director', '', 'producer', '', 'startDate', p_shoot, 'endDate', '', 'notes', p_notes,
      'code', case when pre = '' then '' else pre || '-' || y || '-' || lpad(nxt::text, greatest(3, length(nxt::text)), '0') end, 'color', '#C8503F', 'createdAt', hubcmd.iso(), 'updatedAt', hubcmd.iso())
    || '{"script":{"text":"","fileName":"","format":"","importedAt":""},"scenes":[],"shootingDays":[],"locations":[],"contacts":[],"shots":[],"tasks":[],"gear":[],"vendors":[],"post":{"cuts":[],"deliverables":[]},"scriptVersions":[],"music":{"tracks":[],"activeTrackId":"","sections":[],"notes":""},"breakdownStatus":"none","hiddenTabs":[]}'::jsonb
    || jsonb_build_object('budget', jsonb_build_object('lines', '[]'::jsonb, 'contingencyPct', hubcmd.num(coalesce(w ->> 'budgetContingency', '10')), 'currency', coalesce(nullif(w ->> 'budgetCurrency', ''), 'EUR'), 'cap', ''));
  -- the task a new Music Video brings (autoTasks.js)
  auto_ := 'Edit || ' || btrim(p_title);
  if p_category = 'Music Video' and not exists (select 1 from public.library where kind = 'task' and hubcmd.norm(data ->> 'title') = hubcmd.norm(auto_)) then
    t := jsonb_build_object('id', hubcmd.uid(), 'title', auto_, 'notes', '', 'assigneeId', '', 'assignee', '', 'dept', 'Production', 'due', '', 'priority', 'normal', 'status', 'todo', 'createdAt', hubcmd.iso(), 'doneAt', '')
      || coalesce((select jsonb_build_object('assigneeId', user_id, 'assignee', name) from public.members where active and hubcmd.norm(name) = hubcmd.norm('Αναστασία Πουπουλίδου') limit 1), '{}')
      || coalesce((select jsonb_build_object('listId', x ->> 'id', 'listInfo', jsonb_build_object('name', x ->> 'name', 'color', x ->> 'color', 'icon', x ->> 'icon')) from jsonb_array_elements(hubcmd.arr(w -> 'taskLists')) x where hubcmd.norm(x ->> 'name') = 'editing' limit 1), '{}');
  end if;
  if p_go then
    insert into public.projects (id, workspace_id, data) values (k, hubcmd.ws(), d);
    perform hubcmd.sync_shoot(k, '', p_shoot);
    if t is not null then insert into public.library (id, workspace_id, kind, data) values (t ->> 'id', hubcmd.ws(), 'task', t); end if;
    perform hubcmd.log('created', 'project', d ->> 'title', k, '');
  end if;
  return hubcmd.shape('new project', jsonb_strip_nulls(jsonb_build_object('id', k, 'code', d ->> 'code', 'title', d ->> 'title', 'artist', p_artist, 'client', p_client, 'category', p_category, 'status', p_status, 'shoot_day_in_calendar', nullif(p_shoot, ''), 'task_it_brings', t ->> 'title', 'link', case when p_go then 'https://hub.themadlions.com/#/p/' || k end)), p_go,
    case when twin is not null then 'A project with this title is there already: ' || twin end);
end $$;

-- p_set: any of title, artist, client, director, producer, category, status, startDate (the shoot day), endDate, notes
create or replace function hubcmd.project_set(q text, p_set jsonb, p_go boolean default false) returns jsonb language plpgsql volatile set search_path = pg_catalog as $$
declare i text := hubcmd.pid(q); o jsonb; k text; v jsonb;
begin
  select data into o from public.projects where id = i for update;
  for k, v in select * from jsonb_each(p_set) loop
    if k not in ('title', 'artist', 'client', 'director', 'producer', 'category', 'status', 'startDate', 'endDate', 'notes') or jsonb_typeof(v) <> 'string' then raise exception 'Not a field this command changes: %', k; end if;
    if k in ('startDate', 'endDate') and v #>> '{}' <> '' then perform hubcmd.day(v #>> '{}'); end if;
    if k = 'title' and btrim(v #>> '{}') = '' then raise exception 'The project needs a title.'; end if;
    if k = 'category' and v #>> '{}' not in ('Music Video', 'Event', 'Editing', 'Ad', 'Trailer Spot', 'Visuals', 'IV', 'VidCast', 'TV Show', 'Other') then raise exception 'No category %.', v; end if;
    if k = 'status' and v #>> '{}' not in ('Development', 'Pre-production', 'Production', 'Post-production', 'Delivered', 'On hold') then raise exception 'No status %.', v; end if;
  end loop;
  if p_go then
    update public.projects set data = data || p_set || jsonb_build_object('updatedAt', hubcmd.iso()) where id = i;
    if p_set ? 'startDate' then perform hubcmd.sync_shoot(i, coalesce(o ->> 'startDate', ''), p_set ->> 'startDate'); end if;
    perform hubcmd.log('updated', 'project', coalesce(p_set ->> 'title', o ->> 'title'), i, (select string_agg(x, ', ') from jsonb_object_keys(p_set) x));
  end if;
  return hubcmd.shape('project', jsonb_build_object('project', o ->> 'title', 'before', (select jsonb_object_agg(x, o -> x) from jsonb_object_keys(p_set) x), 'after', p_set), p_go, case when p_set ? 'startDate' then 'the Calendar''s shoot day follows' end);
end $$;

create or replace function hubcmd.contact_add(p_name text, p_role text default '', p_phone text default '', p_email text default '', p_kind text default 'crew', p_dept text default '', p_notes text default '', p_go boolean default false) returns jsonb
language plpgsql volatile set search_path = pg_catalog as $$
declare d jsonb; twin text;
begin
  if btrim(coalesce(p_name, '')) = '' then raise exception 'The contact needs a name.'; end if;
  if not exists (select 1 from public.library where kind = 'contact' and data ->> 'kind' = p_kind) then raise exception 'No kind of contact "%".', p_kind; end if;
  select string_agg(concat_ws(' · ', data ->> 'name', data ->> 'role'), '; ') into twin from public.library where kind = 'contact' and hubcmd.norm(data ->> 'name') = hubcmd.norm(p_name);
  d := jsonb_build_object('id', hubcmd.uid(), 'name', btrim(p_name), 'role', p_role, 'phone', p_phone, 'email', p_email, 'kind', p_kind, 'dept', p_dept, 'notes', p_notes, 'agent', '', 'agentPhone', '', 'tags', '[]'::jsonb, 'photos', '[]'::jsonb, 'createdAt', hubcmd.iso());
  if p_go then
    insert into public.library (id, workspace_id, kind, data) values (d ->> 'id', hubcmd.ws(), 'contact', d);
    perform hubcmd.log('created', 'contact', d ->> 'name', null, '');
  end if;
  return hubcmd.shape('new contact', d, p_go, case when twin is not null then 'Already in the Database: ' || twin end);
end $$;

-- ---------- changing money: only after Alex has seen the preview and said yes ----------
-- a teammate's fee in their My Finance follows its budget line (budget.js syncLineWorklog)
create or replace function hubcmd.sync_worklog(p_project text, p_line text) returns void language plpgsql volatile set search_path = pg_catalog as $$
declare p jsonb; l jsonb; w record; last_ jsonb; settled boolean; has boolean; d jsonb; meth text; est numeric;
begin
  select data into p from public.projects where id = p_project;
  select x into l from jsonb_array_elements(hubcmd.arr(p #> '{budget,lines}')) x where x ->> 'id' = p_line;
  if coalesce(l ->> 'memberId', '') = '' or hubcmd.line_est(l) <= 0 then return; end if;
  select id, data into w from public.worklog where data ->> 'budgetLineId' = p_line limit 1 for update;
  est := hubcmd.line_est(l);
  has := jsonb_array_length(hubcmd.arr(l -> 'payments')) > 0;
  last_ := hubcmd.arr(l -> 'payments') -> -1;
  settled := has and hubcmd.line_balance(l) = 0;
  meth := case when has then case last_ ->> 'method' when 'Bank' then 'Bank transfer' when 'Cash' then 'Cash' when 'Card' then 'Other' when 'Other' then 'Other' end end;
  d := jsonb_build_object('id', coalesce(w.id, hubcmd.uid()), 'createdAt', coalesce(nullif(w.data ->> 'createdAt', ''), hubcmd.iso()), 'userId', l ->> 'memberId', 'budgetLineId', p_line, 'projectId', p_project,
    'date', coalesce(nullif(l ->> 'date', ''), nullif(w.data ->> 'date', ''), hubcmd.today()), 'client', coalesce(nullif(p ->> 'client', ''), p ->> 'title'),
    'description', case when (l ->> 'reimburse') = 'true' then 'Refund · ' else '' end || case when coalesce(p ->> 'client', '') <> '' then (p ->> 'title') || ' · ' || (l ->> 'description') else l ->> 'description' end,
    'amount', case when (l ->> 'reimburse') = 'true' then round(est * (1 + hubcmd.num(l ->> 'vatPct') / 100), 2) else est end, 'notes', coalesce(w.data ->> 'notes', ''),
    'method', coalesce(meth, nullif(w.data ->> 'method', ''), 'Bank transfer'),
    'status', case when has then case when settled then 'paid' else 'pending' end else coalesce(nullif(w.data ->> 'status', ''), 'pending') end,
    'paidDate', case when has then case when settled then last_ ->> 'date' else '' end else coalesce(w.data ->> 'paidDate', '') end);
  if w.id is null then insert into public.worklog (id, workspace_id, user_id, data) values (d ->> 'id', hubcmd.ws(), (l ->> 'memberId')::uuid, d);
  else update public.worklog set data = d, user_id = (l ->> 'memberId')::uuid where id = w.id; end if;
end $$;

-- pays a budget line (PaymentModal recordPayment): the expense in Finance, the payment on the line, the teammate's My
-- Finance, all three or none. p_line: the line's id from hubcmd.budget(). No amount = the whole balance.
create or replace function hubcmd.pay(p_project text, p_line text, p_amount numeric default null, p_date text default null, p_method text default 'Bank', p_doc text default 'invoice', p_doc_number text default '', p_note text default '', p_vat numeric default null, p_advance boolean default false, p_go boolean default false) returns jsonb
language plpgsql volatile set search_path = pg_catalog as $$
declare i text := hubcmd.pid(p_project); p jsonb; l jsonb; n int; bal numeric; w jsonb; fin text; tx jsonb; loose record; pay_ jsonb; twins text; note_ text;
begin
  if p_method not in ('Bank', 'Cash', 'Card', 'Other') then raise exception 'Method: Bank, Cash, Card or Other.'; end if;
  if p_doc not in ('invoice', 'receipt', 'none') then raise exception 'Document: invoice, receipt or none.'; end if;
  select data into p from public.projects where id = i for update;
  select x, k - 1 into l, n from jsonb_array_elements(hubcmd.arr(p #> '{budget,lines}')) with ordinality t(x, k) where x ->> 'id' = p_line;
  if l is null then raise exception 'This budget has no line %.', p_line; end if;
  bal := hubcmd.line_balance(l);
  if hubcmd.line_est(l) <= 0 then raise exception 'This line has no agreed amount: set it in the Budget first.'; end if;
  if bal <= 0 then raise exception 'This line is already paid in full.'; end if;
  p_amount := coalesce(p_amount, bal);
  if p_amount <= 0 or p_amount > bal then raise exception 'The amount must be between 0 and the balance, %.', bal; end if;
  p_date := case when p_date is not null then hubcmd.day(p_date) else coalesce(
    (select min(d ->> 'date') from jsonb_array_elements(hubcmd.arr(p -> 'shootingDays')) d where d ->> 'date' <> ''),
    (select min(data ->> 'date') from public.events where project_id = i and data ->> 'type' = 'shoot'), nullif(p ->> 'startDate', ''), hubcmd.today()) end;
  select settings into w from public.workspaces where id = hubcmd.ws();
  p_vat := case when p_doc = 'none' then 0 else coalesce(p_vat, nullif(hubcmd.num(l ->> 'vatPct'), 0), (select hubcmd.num(coalesce(data ->> 'vatDefault', '24')) from public.finance where kind = 'settings' limit 1), 24) end;
  fin := coalesce(nullif(l ->> 'fin', ''),
    (select coalesce(nullif(c ->> 'fin', ''), 'Other expense') from jsonb_array_elements(hubcmd.arr(w -> 'budgetCategories')) g, jsonb_array_elements(hubcmd.arr(g -> 'cats')) c where c ->> 'name' = l ->> 'category' limit 1),
    case when l ->> 'kind' = 'cast' then 'Cast' when l ->> 'kind' = 'crew' or coalesce(l ->> 'memberId', '') <> '' then 'Crew' end, 'Other expense');
  -- the very payment is in Finance already but came loose from its line: tied back, no second expense
  select f.id, f.data into loose from public.finance f where f.kind = 'tx' and f.data ->> 'type' = 'expense' and f.data ->> 'status' = 'paid' and f.data ->> 'budgetLineId' = p_line and hubcmd.num(f.data ->> 'net') = p_amount
    and not exists (select 1 from jsonb_array_elements(hubcmd.arr(l -> 'payments')) y where y ->> 'txId' = f.id) limit 1;
  if loose.id is not null then
    tx := loose.data;
    pay_ := jsonb_build_object('txId', loose.id, 'date', coalesce(nullif(tx ->> 'paidOn', ''), nullif(tx ->> 'date', ''), p_date), 'amount', p_amount, 'method', coalesce(nullif(tx ->> 'method', ''), p_method));
    note_ := 'Finance holds this very payment already: it is tied to the line, no new expense.';
  else
    tx := jsonb_build_object('id', hubcmd.uid(), 'type', 'expense', 'date', p_date, 'projectId', i, 'category', fin, 'description', (l ->> 'description') || case when p_note <> '' then ' · ' || p_note else '' end, 'party', hubcmd.payee(l),
      'net', p_amount, 'vatPct', p_vat, 'status', 'paid', 'doc', p_doc, 'docNumber', p_doc_number, 'docLink', '', 'method', p_method, 'paidOn', p_date, 'notes', '', 'syncBudget', false, 'createdAt', hubcmd.iso(), 'budgetLineId', p_line);
    pay_ := jsonb_build_object('txId', tx ->> 'id', 'date', p_date, 'amount', p_amount, 'method', p_method) || case when p_advance then '{"kind":"advance"}'::jsonb else '{}'::jsonb end;
    select string_agg((data ->> 'net') || ' on ' || (data ->> 'date'), ', ') into twins from public.finance where kind = 'tx' and data ->> 'type' = 'expense' and data ->> 'projectId' = i and coalesce(data ->> 'budgetLineId', '') = '' and hubcmd.payee(l) <> '' and hubcmd.norm(data ->> 'party') = hubcmd.norm(hubcmd.payee(l));
    if twins is not null then note_ := 'Careful: Finance already has an expense to them on this project, tied to no line: ' || twins; end if;
  end if;
  if hubcmd.claimed(l) then note_ := concat_ws(' ', note_, 'They marked it paid themselves; this confirms it.'); end if;
  if p_go then
    if loose.id is null then insert into public.finance (id, workspace_id, kind, data) values (tx ->> 'id', hubcmd.ws(), 'tx', tx); end if;
    l := l || jsonb_build_object('payments', hubcmd.arr(l -> 'payments') || jsonb_build_array(pay_));
    l := l || jsonb_build_object('actual', hubcmd.line_paid(l));
    update public.projects set data = jsonb_set(jsonb_set(data, array['budget', 'lines', n::text], l), '{updatedAt}', to_jsonb(hubcmd.iso())) where id = i;
    perform hubcmd.sync_worklog(i, p_line);
    perform hubcmd.log('updated', 'project', p ->> 'title', i, 'budget');
  end if;
  return hubcmd.shape('payment', jsonb_build_object('project', p ->> 'title', 'line', l ->> 'description', 'to', hubcmd.payee(l), 'agreed', hubcmd.line_est(l), 'amount', p_amount, 'balance_after', bal - p_amount, 'date', pay_ ->> 'date', 'method', pay_ ->> 'method', 'document', tx ->> 'doc', 'vat_pct', tx -> 'vatPct', 'finance_category', tx ->> 'category'), p_go, note_);
end $$;

-- a new invoice, always a draft, to a saved client. p_lines: [{"description": "...", "project": "...", "date": "", "unitPrice": 100}]
create or replace function hubcmd.invoice_new(p_client text, p_lines jsonb, p_date text default null, p_months int default null, p_vat numeric default 0, p_project text default null, p_notes text default '', p_go boolean default false) returns jsonb
language plpgsql volatile set search_path = pg_catalog as $$
declare s jsonb; sid text; c jsonb; pf jsonb; d jsonb; dt text := coalesce(hubcmd.day(p_date), hubcmd.today()); mo int; pr text; num_ text; ls jsonb; twin text;
begin
  select id, data into sid, s from public.finance where kind = 'settings' limit 1 for update;
  select x into c from jsonb_array_elements(hubcmd.arr(s -> 'invoiceClients')) x where x ->> 'id' = hubcmd.client(p_client) ->> 'client_id';
  if jsonb_typeof(p_lines) <> 'array' or jsonb_array_length(p_lines) = 0 then raise exception 'The invoice needs a line.'; end if;
  select jsonb_agg(jsonb_build_object('description', btrim(x ->> 'description'), 'project', coalesce(x ->> 'project', ''), 'date', coalesce(x ->> 'date', ''), 'unitPrice', hubcmd.num(x ->> 'unitPrice')) order by n) into ls from jsonb_array_elements(p_lines) with ordinality t(x, n);
  if exists (select 1 from jsonb_array_elements(ls) x where coalesce(x ->> 'description', '') = '' or hubcmd.num(x ->> 'unitPrice') <= 0) then raise exception 'Every line needs a description and an amount.'; end if;
  if p_project is not null then pr := hubcmd.pid(p_project); end if;
  pf := s -> 'invoiceProfile';
  num_ := coalesce(pf ->> 'numberPrefix', '') || coalesce(pf ->> 'nextNumber', '');
  if num_ = '' then raise exception 'Finance has no next invoice number.'; end if;
  select data ->> 'number' into twin from public.finance where kind = 'invoice' and ltrim(regexp_replace(data ->> 'number', '\D', '', 'g'), '0') = ltrim(regexp_replace(num_, '\D', '', 'g'), '0') limit 1;
  if twin is not null then raise exception 'Invoice #% exists already: the next number in Company & stamp needs a look.', twin; end if;
  mo := coalesce(p_months, nullif(hubcmd.num(c ->> 'payMonths'), 0)::int);
  d := jsonb_build_object('id', gen_random_uuid(), 'number', num_, 'date', dt, 'dueDate', case when mo is null then '' else to_char(dt::date + make_interval(months => mo), 'YYYY-MM-DD') end, 'projectId', coalesce(pr, ''), 'status', 'draft',
    'currency', coalesce(nullif(pf ->> 'currency', ''), 'EUR'), 'showBgn', coalesce((pf ->> 'showBgn')::boolean, true), 'exchangeRate', coalesce(nullif(hubcmd.num(pf ->> 'exchangeRate'), 0), 1.95583), 'vatPct', p_vat, 'vatNote', coalesce(pf ->> 'vatNote', ''),
    'clientId', c ->> 'id', 'recipient', jsonb_build_object('name', c ->> 'name', 'address', c ->> 'address', 'vatNo', c ->> 'vatNo'), 'lines', ls, 'notes', p_notes,
    -- the stamp, logo and header stay empty: the hub then prints the ones of Company & stamp
    'company', jsonb_build_object('name', pf ->> 'companyName', 'web', pf ->> 'web', 'providerName', pf ->> 'providerName', 'providerAddress', pf ->> 'providerAddress', 'providerVatNo', pf ->> 'providerVatNo', 'bankName', pf ->> 'bankName', 'bankBic', pf ->> 'bankBic', 'bankIban', pf ->> 'bankIban', 'stamp', '', 'headerImage', '', 'logo', ''));
  if p_go then
    insert into public.finance (id, workspace_id, kind, data) values (d ->> 'id', hubcmd.ws(), 'invoice', d);
    update public.finance set data = jsonb_set(data, '{invoiceProfile,nextNumber}', to_jsonb(hubcmd.num(pf ->> 'nextNumber') + 1)) where id = sid and kind = 'settings';
    perform hubcmd.log('created', 'invoice', '#' || num_, pr, '');
  end if;
  return hubcmd.shape('new invoice, a draft', jsonb_build_object('number', num_, 'client', c ->> 'name', 'date', dt, 'due', d ->> 'dueDate', 'lines', ls, 'vat_pct', p_vat, 'total', round(hubcmd.inv_total(d), 2)), p_go, 'nothing is sent to the client');
end $$;

-- p_status: draft, sent or paid (paid on p_on, today when left out)
create or replace function hubcmd.invoice_set(p_number text, p_status text, p_on text default null, p_go boolean default false) returns jsonb
language plpgsql volatile set search_path = pg_catalog as $$
declare r record; n int; d jsonb;
begin
  if p_status not in ('draft', 'sent', 'paid') then raise exception 'Status: draft, sent or paid.'; end if;
  if regexp_replace(p_number, '\D', '', 'g') = '' then raise exception 'Which invoice number?'; end if;
  select count(*) into n from public.finance where kind = 'invoice' and (data ->> 'number' = btrim(p_number) or data ->> 'number' ~ ('^10+' || regexp_replace(p_number, '\D', '', 'g') || '$'));
  if n <> 1 then raise exception '% invoices have the number %.', n, p_number; end if;
  select id, data into r from public.finance where kind = 'invoice' and (data ->> 'number' = btrim(p_number) or data ->> 'number' ~ ('^10+' || regexp_replace(p_number, '\D', '', 'g') || '$')) for update;
  d := r.data || jsonb_build_object('status', p_status, 'paidOn', case when p_status = 'paid' then coalesce(hubcmd.day(p_on), hubcmd.today()) else '' end);
  if p_go then
    update public.finance set data = d where id = r.id;
    perform hubcmd.log('updated', 'invoice', '#' || (d ->> 'number'), null, 'status');
  end if;
  return hubcmd.shape('invoice', jsonb_build_object('number', d ->> 'number', 'client', d #>> '{recipient,name}', 'total', round(hubcmd.inv_total(d), 2), 'before', r.data ->> 'status', 'after', p_status, 'paid_on', d ->> 'paidOn'), p_go,
    'only the tick on the invoice changes: a payment on the client''s statement and the income in Transactions are separate, as in the hub');
end $$;

create or replace function hubcmd.help() returns text language sql stable set search_path = pg_catalog as $$
  select string_agg(format('%s(%s)', p.proname, pg_get_function_arguments(p.oid)), E'\n' order by p.provolatile desc, p.proname) from pg_proc p
  where p.pronamespace = 'hubcmd'::regnamespace and p.proname in ('brief', 'find', 'project', 'projects', 'budget', 'owed', 'invoices', 'client', 'events', 'tasks', 'task_add', 'task_set', 'event_add', 'project_new', 'project_set', 'contact_add', 'pay', 'invoice_new', 'invoice_set')
$$;

revoke all on all functions in schema hubcmd from public, anon, authenticated;
