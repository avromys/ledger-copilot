-- 0006_compliance.sql
-- SOC 2 control + evidence tracking.

create type public.control_status as enum ('not_started', 'in_progress', 'passing', 'failing', 'waived');

create table public.controls (
  id uuid primary key default uuid_generate_v4(),
  organization_id uuid not null references public.organizations(id) on delete cascade,
  control_id text not null,            -- e.g. CC6.1
  category text not null,              -- common criteria, availability, etc.
  description text not null,
  owner_user_id uuid references auth.users(id),
  status public.control_status not null default 'not_started',
  last_reviewed_at timestamptz,
  unique (organization_id, control_id)
);

create table public.evidence (
  id uuid primary key default uuid_generate_v4(),
  organization_id uuid not null references public.organizations(id) on delete cascade,
  control_id uuid not null references public.controls(id) on delete cascade,
  collected_at timestamptz not null default now(),
  collected_by_kind public.audit_actor_kind not null,
  collected_by text,
  artifact_kind text not null,         -- screenshot, policy_doc, query_result
  storage_path text not null,
  checksum text not null,
  metadata jsonb not null default '{}'
);
create index evidence_control_idx on public.evidence (control_id);

alter table public.controls enable row level security;
alter table public.evidence enable row level security;
create policy "members read org controls" on public.controls
  for select using (organization_id in (select organization_id from public.org_ids_for(auth.uid())));
create policy "admin manages controls" on public.controls
  for all using (public.has_org_role(auth.uid(), organization_id, 'admin'))
        with check (public.has_org_role(auth.uid(), organization_id, 'admin'));
create policy "members read evidence" on public.evidence
  for select using (organization_id in (select organization_id from public.org_ids_for(auth.uid())));
create policy "admin writes evidence" on public.evidence
  for insert with check (public.has_org_role(auth.uid(), organization_id, 'admin'));

-- touch 00161
