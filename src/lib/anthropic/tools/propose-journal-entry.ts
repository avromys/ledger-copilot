import { z } from 'zod';

import type { Tool } from './types';

const argsSchema = z.object({
  memo: z.string().min(1),
  postings: z.array(z.object({
    account_code: z.string(),
    amount_cents: z.number().int(),
    direction: z.enum(['debit', 'credit']),
    customer_id: z.string().optional(),
  })).min(2),
});

const resultSchema = z.object({
  ok: z.boolean(),
  data: z.unknown().optional(),
  error: z.string().optional(),
});

export const proposeJournalEntryTool: Tool<z.infer<typeof argsSchema>, z.infer<typeof resultSchema>> = {
  name: 'propose_journal_entry',
  description: `Propose a balanced journal entry. Does NOT post it — returns a proposal id for the human to review.`,
  inputSchema: {
    type: 'object',
    properties: {
      memo: { type: 'string', minLength: 1 },
      postings: {
        type: 'array',
        minItems: 2,
        items: {
          type: 'object',
          required: ['account_code', 'amount_cents', 'direction'],
          properties: {
            account_code: { type: 'string' },
            amount_cents: { type: 'integer' },
            direction: { type: 'string', enum: ['debit', 'credit'] },
            customer_id: { type: 'string' },
          },
        },
      },
    },
    required: ['memo', 'postings'],
  },
  argsSchema,
  resultSchema,
  requiresRole: 'analyst',
  async handler(args, ctx) {
    const signed = args.postings.map((p) => p.direction === 'debit' ? p.amount_cents : -p.amount_cents);
    const sum = signed.reduce((a, b) => a + b, 0);
    if (sum !== 0) return { ok: false, error: 'entry is unbalanced' };
    const { data, error } = await ctx.supabase
      .from('ledger_entry_proposals' as never)
      .insert({ memo: args.memo, postings: args.postings, status: 'pending' } as never)
      .select('id')
      .single();
    if (error) return { ok: false, error: error.message };
    return { ok: true, data: { proposal_id: (data as { id: string }).id } };
  },
};

// touch 00337
