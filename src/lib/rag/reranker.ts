import type { RetrievalHit } from './retriever';

/**
 * Lightweight rule-based re-ranker. In production this calls a dedicated
 * re-ranking model (e.g. Cohere rerank-3.5). For local development we score
 * by lexical overlap with the query.
 */
export async function rerank(query: string, hits: RetrievalHit[], topK: number): Promise<RetrievalHit[]> {
  const tokens = query.toLowerCase().split(/\W+/).filter(Boolean);
  const rescored = hits.map((h) => {
    const lc = h.content.toLowerCase();
    const overlap = tokens.reduce((s, t) => s + (lc.includes(t) ? 1 : 0), 0);
    return { ...h, score: h.score * 0.7 + (overlap / tokens.length) * 0.3 };
  });
  rescored.sort((a, b) => b.score - a.score);
  return rescored.slice(0, topK);
}

// touch 00480
