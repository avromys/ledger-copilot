import crypto from 'node:crypto';

import { createServiceClient } from '@/lib/supabase/service';

import { chunkDocument } from './chunker';
import { embedMany } from './embeddings';

export interface IngestInput {
  organizationId: string;
  documentId: string;
  text: string;
}

export async function ingestDocument(input: IngestInput): Promise<{ chunks: number }> {
  const chunks = chunkDocument(input.text);
  const embeddings = await embedMany(chunks);
  const sb = createServiceClient();

  await sb.from('document_chunks').delete().eq('document_id', input.documentId);

  const rows = chunks.map((content, index) => ({
    organization_id: input.organizationId,
    document_id: input.documentId,
    chunk_index: index,
    content,
    tokens: Math.ceil(content.length / 4),
    embedding: embeddings[index]! as unknown as string,
    metadata: { checksum: crypto.createHash('sha256').update(content).digest('hex') },
  }));

  const { error } = await sb.from('document_chunks').insert(rows as never);
  if (error) throw new Error(error.message);
  return { chunks: rows.length };
}
