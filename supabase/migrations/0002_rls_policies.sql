-- 0002_rls_policies.sql
-- Enable row-level security on every business-data table.

create or replace function public.org_ids_for(uid uuid)
returns table (organization_id uuid)
language sql security definer set search_path = public as $$
  select m.organization_id from public.memberships m where m.user_id = uid
$$;

create or replace function public.has_org_role(uid uuid, org uuid, min_role public.member_role)
returns boolean language sql security definer set search_path = public as $$
  with my as (
    select role from public.memberships
    where user_id = uid and organization_id = org
  )
  select coalesce(
    case min_role
      when 'viewer'  then (select 1 from my) is not null
      when 'analyst' then exists(select 1 from my where role in ('analyst','admin','owner'))
      when 'admin'   then exists(select 1 from my where role in ('admin','owner'))
      when 'owner'   then exists(select 1 from my where role = 'owner')
    end, false);
$$;

alter table public.organizations enable row level security;
alter table public.memberships  enable row level security;
alter table public.customers    enable row level security;
alter table public.accounts     enable row level security;
alter table public.ledger_entries  enable row level security;
alter table public.ledger_postings enable row level security;
alter table public.transactions    enable row level security;
alter table public.reconciliations enable row level security;

-- organizations: members can see their own org; only owners can update.
create policy "members can read their org" on public.organizations
  for select using (id in (select organization_id from public.org_ids_for(auth.uid())));
create policy "owners can update org" on public.organizations
  for update using (public.has_org_role(auth.uid(), id, 'owner'));

-- memberships: members can read their org's roster.
create policy "members read memberships" on public.memberships
  for select using (organization_id in (select organization_id from public.org_ids_for(auth.uid())));
create policy "owners manage memberships" on public.memberships
  for all using (public.has_org_role(auth.uid(), organization_id, 'owner'))
        with check (public.has_org_role(auth.uid(), organization_id, 'owner'));

-- generic select-for-members, insert-for-analysts, update-for-admins pattern
do $$
declare t text;
begin
  for t in select unnest(array['customers','accounts','ledger_entries',
                               'ledger_postings','transactions','reconciliations']) loop
    execute format($f$
      create policy "read in org" on public.%1$I
        for select using (organization_id in (select organization_id from public.org_ids_for(auth.uid())));
      create policy "analyst writes" on public.%1$I
        for insert with check (public.has_org_role(auth.uid(), organization_id, 'analyst'));
      create policy "admin updates" on public.%1$I
        for update using (public.has_org_role(auth.uid(), organization_id, 'admin'))
                with check (public.has_org_role(auth.uid(), organization_id, 'admin'));
      create policy "admin deletes" on public.%1$I
        for delete using (public.has_org_role(auth.uid(), organization_id, 'admin'));
    $f$, t);
  end loop;
end $$;
