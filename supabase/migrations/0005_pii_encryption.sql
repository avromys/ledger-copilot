-- 0005_pii_encryption.sql
-- Helpers for envelope-encrypted PII columns. Encryption itself is performed
-- in the application layer (see src/lib/encryption/*); these helpers only
-- store the resulting ciphertext + searchable HMAC hash.

create table public.pii_keys (
  id uuid primary key default uuid_generate_v4(),
  organization_id uuid not null references public.organizations(id) on delete cascade,
  key_id text not null,           -- KMS key id
  alias text not null,
  rotated_at timestamptz,
  created_at timestamptz not null default now(),
  unique (organization_id, alias)
);

alter table public.pii_keys enable row level security;
create policy "owners manage pii keys" on public.pii_keys
  for all using (public.has_org_role(auth.uid(), organization_id, 'owner'))
        with check (public.has_org_role(auth.uid(), organization_id, 'owner'));

-- A "redacted view" projects customer rows with PII columns masked.
create or replace view public.customers_redacted as
select
  id,
  organization_id,
  external_id,
  display_name,
  -- never return raw bytes; analysts use the API which decrypts under audit
  case when email_enc is null then null else '***@***' end as email_masked,
  case when phone_enc is null then null else '***-***-****' end as phone_masked,
  metadata - 'pii' as metadata_safe,
  created_at,
  updated_at
from public.customers;
