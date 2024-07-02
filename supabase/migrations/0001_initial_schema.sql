-- 0001_initial_schema.sql
-- Core multi-tenant ledger schema. Every business-data table carries an
-- organization_id and is protected by RLS in a later migration.

create extension if not exists "uuid-ossp";
create extension if not exists "pgcrypto";
create extension if not exists "citext";

-- Organizations -- top-level tenant
create table public.organizations (
  id uuid primary key default uuid_generate_v4(),
  slug citext not null unique,
  name text not null,
  legal_name text,
  country text not null default 'US',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- Memberships join auth.users to organizations
create type public.member_role as enum ('owner', 'admin', 'analyst', 'viewer');

create table public.memberships (
  id uuid primary key default uuid_generate_v4(),
  organization_id uuid not null references public.organizations(id) on delete cascade,
  user_id uuid not null references auth.users(id) on delete cascade,
  role public.member_role not null default 'analyst',
  created_at timestamptz not null default now(),
  unique (organization_id, user_id)
);

-- Customers (counterparties)
create table public.customers (
  id uuid primary key default uuid_generate_v4(),
  organization_id uuid not null references public.organizations(id) on delete cascade,
  external_id text,
  display_name text not null,
  email_enc bytea,             -- envelope-encrypted PII
  email_hash bytea,            -- HMAC for lookups
  phone_enc bytea,
  phone_hash bytea,
  metadata jsonb not null default '{}',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create index customers_org_idx on public.customers (organization_id);
create index customers_email_hash_idx on public.customers (email_hash);

-- Chart of accounts (double-entry)
create type public.account_kind as enum ('asset', 'liability', 'equity', 'revenue', 'expense');

create table public.accounts (
  id uuid primary key default uuid_generate_v4(),
  organization_id uuid not null references public.organizations(id) on delete cascade,
  code text not null,
  name text not null,
  kind public.account_kind not null,
  parent_id uuid references public.accounts(id),
  is_active boolean not null default true,
  created_at timestamptz not null default now(),
  unique (organization_id, code)
);

-- Ledger entries: each row is the immutable header of a journal entry.
create table public.ledger_entries (
  id uuid primary key default uuid_generate_v4(),
  organization_id uuid not null references public.organizations(id) on delete cascade,
  posted_at timestamptz not null default now(),
  memo text,
  source text not null default 'manual',
  external_id text,
  reversed_of uuid references public.ledger_entries(id),
  created_by uuid references auth.users(id)
);
create index ledger_entries_org_posted_idx on public.ledger_entries (organization_id, posted_at desc);

-- Each entry has 2..N posting rows that must sum to zero (debits = credits).
create table public.ledger_postings (
  id uuid primary key default uuid_generate_v4(),
  organization_id uuid not null references public.organizations(id) on delete cascade,
  entry_id uuid not null references public.ledger_entries(id) on delete cascade,
  account_id uuid not null references public.accounts(id),
  amount_cents bigint not null,
  currency text not null default 'USD',
  customer_id uuid references public.customers(id)
);
create index ledger_postings_entry_idx on public.ledger_postings (entry_id);
create index ledger_postings_account_idx on public.ledger_postings (account_id);

-- Transactions: bank/processor-side mirror of ledger entries.
create table public.transactions (
  id uuid primary key default uuid_generate_v4(),
  organization_id uuid not null references public.organizations(id) on delete cascade,
  processor text not null,
  processor_id text not null,
  occurred_at timestamptz not null,
  amount_cents bigint not null,
  currency text not null,
  status text not null default 'posted',
  raw jsonb not null default '{}',
  matched_entry_id uuid references public.ledger_entries(id),
  created_at timestamptz not null default now(),
  unique (processor, processor_id)
);

-- Reconciliation runs.
create table public.reconciliations (
  id uuid primary key default uuid_generate_v4(),
  organization_id uuid not null references public.organizations(id) on delete cascade,
  account_id uuid not null references public.accounts(id),
  period_start date not null,
  period_end date not null,
  status text not null default 'pending',
  matched_count int not null default 0,
  unmatched_count int not null default 0,
  finished_at timestamptz,
  created_at timestamptz not null default now()
);

-- updated_at trigger
create or replace function public.tg_set_updated_at()
returns trigger language plpgsql as $$
begin
  new.updated_at = now();
  return new;
end $$;

create trigger organizations_updated_at before update on public.organizations
  for each row execute function public.tg_set_updated_at();
create trigger customers_updated_at before update on public.customers
  for each row execute function public.tg_set_updated_at();
