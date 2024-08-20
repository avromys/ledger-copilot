-- 0004_documents_vectors.sql
-- RAG corpus + pgvector embeddings.

create extension if not exists vector;

create type public.document_kind as enum ('policy', 'contract', 'invoice', 'statement', 'memo', 'other');

create table public.documents (
  id uuid primary key default uuid_generate_v4(),
  organization_id uuid not null references public.organizations(id) on delete cascade,
  kind public.document_kind not null default 'other',
  source_url text,
  storage_path text,
  title text not null,
  bytes int,
  checksum text,
  uploaded_by uuid references auth.users(id),
  uploaded_at timestamptz not null default now(),
  metadata jsonb not null default '{}'
);
create index documents_org_idx on public.documents (organization_id);

create table public.document_chunks (
  id uuid primary key default uuid_generate_v4(),
  organization_id uuid not null references public.organizations(id) on delete cascade,
  document_id uuid not null references public.documents(id) on delete cascade,
  chunk_index int not null,
  content text not null,
  tokens int not null,
  embedding vector(3072) not null,
  metadata jsonb not null default '{}'
);
create index document_chunks_doc_idx on public.document_chunks (document_id);
-- HNSW for the cosine retriever
create index document_chunks_embed_idx on public.document_chunks
  using hnsw (embedding vector_cosine_ops) with (m = 16, ef_construction = 64);

alter table public.documents enable row level security;
alter table public.document_chunks enable row level security;
create policy "members read org documents" on public.documents
  for select using (organization_id in (select organization_id from public.org_ids_for(auth.uid())));
create policy "analyst uploads documents" on public.documents
  for insert with check (public.has_org_role(auth.uid(), organization_id, 'analyst'));
create policy "members read org chunks" on public.document_chunks
  for select using (organization_id in (select organization_id from public.org_ids_for(auth.uid())));

-- touch 00556
