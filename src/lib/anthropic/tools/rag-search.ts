import { z } from 'zod';

import type { Tool } from './types';

const argsSchema = z.object({
  query: z.string().min(2),
  top_k: z.number().int().min(1).max(20).default(8),
  filter_kind: z.enum(['policy','contract','invoice','statement','memo','other']).optional(),
});

const resultSchema = z.object({
  ok: z.boolean(),
  data: z.unknown().optional(),
  error: z.string().optional(),
});

export const ragSearchTool: Tool<z.infer<typeof argsSchema>, z.infer<typeof resultSchema>> = {
  name: 'rag_search',
  description: `Search the policy & contract corpus for a passage. Returns chunks with citation metadata.`,
  inputSchema: {
    type: 'object',
    properties: {
      query: { type: 'string', minLength: 2 },
      top_k: { type: 'integer', minimum: 1, maximum: 20, default: 8 },
      filter_kind: { type: 'string', enum: ['policy','contract','invoice','statement','memo','other'] },
    },
    required: ['query'],
  },
  argsSchema,
  resultSchema,
  requiresRole: 'viewer',
  async handler(args, ctx) {
    const { retrieve } = await import('@/lib/rag/retriever');
    const hits = await retrieve({
      query: args.query,
      topK: args.top_k,
      organizationId: ctx.organizationId,
      filterKind: args.filter_kind,
    });
    return { ok: true, data: { hits } };
  },
};
