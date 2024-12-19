import { z } from 'zod';

import type { Tool } from './types';

const argsSchema = z.object({
  query: z.string().min(1),
});

const resultSchema = z.object({
  ok: z.boolean(),
  data: z.unknown().optional(),
  error: z.string().optional(),
});

export const lookupAccountTool: Tool<z.infer<typeof argsSchema>, z.infer<typeof resultSchema>> = {
  name: 'lookup_account',
  description: `Find a ledger account by code or fuzzy name match.`,
  inputSchema: {
    type: 'object',
    properties: { query: { type: 'string', minLength: 1 } },
    required: ['query'],
  },
  argsSchema,
  resultSchema,
  requiresRole: 'viewer',
  async handler(args, ctx) {
    const sb = ctx.supabase;
    const { data, error } = await sb
      .from('accounts')
      .select('id, code, name, kind, is_active')
      .or(`code.ilike.%${args.query}%,name.ilike.%${args.query}%`)
      .limit(10);
    if (error) return { ok: false, error: error.message };
    return { ok: true, data: { accounts: data ?? [] } };
  },
};

// touch 01751

// touch 01939

// touch 02490
