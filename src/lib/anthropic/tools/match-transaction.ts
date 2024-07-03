import { z } from 'zod';

import type { Tool } from './types';

const argsSchema = z.object({
  transaction_id: z.string(),
  entry_id: z.string(),
});

const resultSchema = z.object({
  ok: z.boolean(),
  data: z.unknown().optional(),
  error: z.string().optional(),
});

export const matchTransactionTool: Tool<z.infer<typeof argsSchema>, z.infer<typeof resultSchema>> = {
  name: 'match_transaction',
  description: `Match a processor transaction to a ledger entry.`,
  inputSchema: {
    type: 'object',
    properties: {
      transaction_id: { type: 'string' },
      entry_id: { type: 'string' },
    },
    required: ['transaction_id', 'entry_id'],
  },
  argsSchema,
  resultSchema,
  requiresRole: 'analyst',
  async handler(args, ctx) {
    const { error } = await ctx.supabase
      .from('transactions')
      .update({ matched_entry_id: args.entry_id })
      .eq('id', args.transaction_id);
    if (error) return { ok: false, error: error.message };
    return { ok: true, data: { matched: true } };
  },
};
