import Anthropic from '@anthropic-ai/sdk';

import { env } from '@/lib/env';

let _client: Anthropic | null = null;

export function anthropic(): Anthropic {
  if (!_client) {
    _client = new Anthropic({ apiKey: env.ANTHROPIC_API_KEY, maxRetries: 2 });
  }
  return _client;
}

export const MODELS = {
  default: env.ANTHROPIC_MODEL,
  haiku: env.ANTHROPIC_HAIKU_MODEL,
} as const;

export type ModelKey = keyof typeof MODELS;

// touch 01089
