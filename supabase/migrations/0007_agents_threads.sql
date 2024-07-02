-- 0007_agents_threads.sql
-- Persisted Claude conversations + tool calls.

create type public.thread_status as enum ('active', 'archived', 'flagged');

create table public.threads (
  id uuid primary key default uuid_generate_v4(),
  organization_id uuid not null references public.organizations(id) on delete cascade,
  created_by uuid not null references auth.users(id) on delete cascade,
  title text,
  status public.thread_status not null default 'active',
  model text not null default 'claude-3-5-sonnet-20241022',
  system_prompt_key text not null default 'ledger_default',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create type public.message_role as enum ('user', 'assistant', 'tool', 'system');

create table public.messages (
  id uuid primary key default uuid_generate_v4(),
  organization_id uuid not null references public.organizations(id) on delete cascade,
  thread_id uuid not null references public.threads(id) on delete cascade,
  role public.message_role not null,
  content jsonb not null,            -- array of content blocks (text/tool_use/tool_result)
  tokens_in int,
  tokens_out int,
  redacted boolean not null default false,
  created_at timestamptz not null default now()
);
create index messages_thread_idx on public.messages (thread_id, created_at);

create table public.tool_invocations (
  id uuid primary key default uuid_generate_v4(),
  organization_id uuid not null references public.organizations(id) on delete cascade,
  thread_id uuid not null references public.threads(id) on delete cascade,
  message_id uuid not null references public.messages(id) on delete cascade,
  tool_name text not null,
  arguments jsonb not null,
  result jsonb,
  latency_ms int,
  status text not null default 'ok',
  created_at timestamptz not null default now()
);
create index tool_invocations_thread_idx on public.tool_invocations (thread_id);

alter table public.threads enable row level security;
alter table public.messages enable row level security;
alter table public.tool_invocations enable row level security;
create policy "members read org threads" on public.threads
  for select using (organization_id in (select organization_id from public.org_ids_for(auth.uid())));
create policy "members write own threads" on public.threads
  for insert with check (organization_id in (select organization_id from public.org_ids_for(auth.uid())));
create policy "members read messages in org" on public.messages
  for select using (organization_id in (select organization_id from public.org_ids_for(auth.uid())));
create policy "members write messages in own thread" on public.messages
  for insert with check (organization_id in (select organization_id from public.org_ids_for(auth.uid())));
create policy "members read tool invocations" on public.tool_invocations
  for select using (organization_id in (select organization_id from public.org_ids_for(auth.uid())));
