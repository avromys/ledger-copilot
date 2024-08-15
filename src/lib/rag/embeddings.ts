import OpenAI from 'openai';

import { env } from '@/lib/env';

let _openai: OpenAI | null = null;

function openai(): OpenAI {
  if (!_openai) _openai = new OpenAI({ apiKey: env.OPENAI_API_KEY });
  return _openai;
}

export async function embed(text: string): Promise<number[]> {
  const res = await openai().embeddings.create({
    model: env.EMBEDDING_MODEL,
    input: text.replace(/\s+/g, ' ').trim(),
  });
  return res.data[0]!.embedding;
}

export async function embedMany(inputs: string[]): Promise<number[][]> {
  const res = await openai().embeddings.create({
    model: env.EMBEDDING_MODEL,
    input: inputs.map((s) => s.replace(/\s+/g, ' ').trim()),
  });
  return res.data.map((d) => d.embedding);
}

// touch 00505
