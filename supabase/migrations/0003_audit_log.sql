-- 0003_audit_log.sql
-- Append-only audit log of every business mutation plus Claude tool invocations.

create type public.audit_actor_kind as enum ('user', 'system', 'agent');
create type public.audit_action     as enum ('create', 'update', 'delete', 'read', 'tool_call', 'login', 'logout');

create table public.audit_log (
  id bigserial primary key,
  organization_id uuid,
  actor_kind public.audit_actor_kind not null,
  actor_id text,
  action public.audit_action not null,
  resource_type text not null,
  resource_id text,
  request_id text,
  ip_address inet,
  user_agent text,
  before jsonb,
  after jsonb,
  metadata jsonb not null default '{}',
  hmac bytea not null,         -- HMAC chain over (prev.hmac || this.payload)
  prev_hmac bytea,
  occurred_at timestamptz not null default now()
);
create index audit_log_org_idx on public.audit_log (organization_id, occurred_at desc);
create index audit_log_resource_idx on public.audit_log (resource_type, resource_id);

-- Audit log is append-only — block UPDATE/DELETE.
create or replace function public.tg_audit_immutable()
returns trigger language plpgsql as $$
begin
  raise exception 'audit_log is append-only';
end $$;
create trigger audit_log_no_update before update on public.audit_log
  for each row execute function public.tg_audit_immutable();
create trigger audit_log_no_delete before delete on public.audit_log
  for each row execute function public.tg_audit_immutable();

alter table public.audit_log enable row level security;
create policy "members read org audit" on public.audit_log
  for select using (organization_id in (select organization_id from public.org_ids_for(auth.uid())));

-- touch 01138
