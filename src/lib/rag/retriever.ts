import { createServiceClient } from '@/lib/supabase/service';

import { embed } from './embeddings';
import { rerank } from './reranker';

export interface RetrievalHit {
  chunk_id: string;
  document_id: string;
  document_title: string;
  document_kind: string;
  content: string;
  score: number;
  metadata: Record<string, unknown>;
}

export interface RetrieveOptions {
  query: string;
  organizationId: string;
  topK: number;
  filterKind?: string;
  rerank?: boolean;
}

export async function retrieve(opts: RetrieveOptions): Promise<RetrievalHit[]> {
  const sb = createServiceClient();
  const embedding = await embed(opts.query);

  const { data, error } = await sb.rpc('match_document_chunks' as never, {
    p_org: opts.organizationId,
    p_query: embedding,
    p_match_count: opts.topK * 3,
    p_filter_kind: opts.filterKind ?? null,
  } as never);

  if (error) throw new Error(error.message);

  const raw = (data ?? []) as Array<{
    chunk_id: string; document_id: string; document_title: string;
    document_kind: string; content: string; similarity: number; metadata: Record<string, unknown>;
  }>;

  const hits: RetrievalHit[] = raw.map((r) => ({
    chunk_id: r.chunk_id,
    document_id: r.document_id,
    document_title: r.document_title,
    document_kind: r.document_kind,
    content: r.content,
    score: r.similarity,
    metadata: r.metadata,
  }));

  if (opts.rerank ?? true) return rerank(opts.query, hits, opts.topK);
  return hits.slice(0, opts.topK);
}
