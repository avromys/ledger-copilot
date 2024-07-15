# RAG

The retrieval pipeline:

1. Documents are chunked (`src/lib/rag/chunker.ts`) with overlap.
2. Chunks are embedded via OpenAI `text-embedding-3-large`.
3. Embeddings live in `document_chunks` with an HNSW pgvector index.
4. Queries are embedded and matched via `match_document_chunks` (RPC).
5. A reranker (`reranker.ts`) tightens the top-k.
6. Hits are returned with full citation metadata so the UI can show
   exact spans.
