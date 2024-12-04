import { z } from 'zod';

import type { Tool } from './types';

const argsSchema = z.object({
  from: z.string().optional(),
  to: z.string().optional(),
  account_code: z.string().optional(),
  limit: z.number().min(1).max(200).default(50),
});

const resultSchema = z.object({
  ok: z.boolean(),
  data: z.unknown().optional(),
  error: z.string().optional(),
});

export const listTransactionsTool: Tool<z.infer<typeof argsSchema>, z.infer<typeof resultSchema>> = {
  name: 'list_transactions',
  description: `List processor transactions, optionally filtered by date range and account.`,
  inputSchema: {
    type: 'object',
    properties: {
      from: { type: 'string', format: 'date' },
      to: { type: 'string', format: 'date' },
      account_code: { type: 'string' },
      limit: { type: 'integer', minimum: 1, maximum: 200, default: 50 },
    },
  },
  argsSchema,
  resultSchema,
  requiresRole: 'viewer',
  async handler(args, ctx) {
    let q = ctx.supabase
      .from('transactions')
      .select('id, processor, processor_id, occurred_at, amount_cents, currency, status')
      .order('occurred_at', { ascending: false })
      .limit(args.limit);
    if (args.from) q = q.gte('occurred_at', args.from);
    if (args.to) q = q.lte('occurred_at', args.to);
    const { data, error } = await q;
    if (error) return { ok: false, error: error.message };
    return { ok: true, data: { transactions: data ?? [] } };
  },
};

// touch 02273
