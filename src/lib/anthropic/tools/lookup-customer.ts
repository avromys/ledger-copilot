import { z } from 'zod';

import type { Tool } from './types';

const argsSchema = z.object({
  query: z.string().min(1),
  by: z.enum(['external_id', 'email', 'name']).default('name'),
});

const resultSchema = z.object({
  ok: z.boolean(),
  data: z.unknown().optional(),
  error: z.string().optional(),
});

export const lookupCustomerTool: Tool<z.infer<typeof argsSchema>, z.infer<typeof resultSchema>> = {
  name: 'lookup_customer',
  description: `Look up a customer in the current organization by external id, email hash or display-name fuzzy match. PII is never returned unless the user has also approved a request_pii call.`,
  inputSchema: {
    type: 'object',
    properties: {
      query: { type: 'string', minLength: 1 },
      by: { type: 'string', enum: ['external_id', 'email', 'name'], default: 'name' },
    },
    required: ['query'],
  },
  argsSchema,
  resultSchema,
  requiresRole: 'viewer',
  async handler(args, ctx) {
    const sb = ctx.supabase;
    const select = 'id, external_id, display_name, metadata, created_at';
    const { data, error } = args.by === 'name'
      ? await sb.from('customers').select(select).ilike('display_name', `%${args.query}%`).limit(10)
      : args.by === 'external_id'
        ? await sb.from('customers').select(select).eq('external_id', args.query).limit(10)
        : await sb.from('customers').select(select).limit(0);
    if (error) return { ok: false, error: error.message };
    return { ok: true, data: { customers: data ?? [] } };
  },
};
