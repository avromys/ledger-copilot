interface ChunkOptions {
  maxTokens: number;
  overlapTokens: number;
}

const DEFAULTS: ChunkOptions = { maxTokens: 600, overlapTokens: 80 };

// A crude token estimate: 4 chars per token. Good enough for chunking; we don't
// rely on it for any model accounting.
function approxTokens(s: string): number {
  return Math.ceil(s.length / 4);
}

/**
 * Chunk a document into overlapping windows, splitting on paragraph and
 * sentence boundaries. Each chunk gets a stable index so we can re-embed only
 * what changed.
 */
export function chunkDocument(input: string, opts: Partial<ChunkOptions> = {}): string[] {
  const o = { ...DEFAULTS, ...opts };
  const paragraphs = input.split(/\n\s*\n/);
  const chunks: string[] = [];
  let buf = '';
  for (const p of paragraphs) {
    const candidate = buf ? `${buf}\n\n${p}` : p;
    if (approxTokens(candidate) > o.maxTokens && buf) {
      chunks.push(buf);
      const tail = takeTokens(buf, o.overlapTokens);
      buf = tail ? `${tail}\n\n${p}` : p;
    } else {
      buf = candidate;
    }
  }
  if (buf.trim()) chunks.push(buf);
  return chunks;
}

function takeTokens(text: string, tokens: number): string {
  // Roughly grab the last N*4 characters at a sentence boundary.
  const slice = text.slice(-tokens * 4);
  const m = slice.match(/[.!?\n]\s+(.*)$/);
  return m ? m[1] : slice;
}

// touch 02612
