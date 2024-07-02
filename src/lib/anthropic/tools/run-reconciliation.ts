import { z } from 'zod';

import type { Tool } from './types';

const argsSchema = z.object({
  account_code: z.string(),
  period_start: z.string(),
  period_end: z.string(),
});

const resultSchema = z.object({
  ok: z.boolean(),
  data: z.unknown().optional(),
  error: z.string().optional(),
});

export const runReconciliationTool: Tool<z.infer<typeof argsSchema>, z.infer<typeof resultSchema>> = {
  name: 'run_reconciliation',
  description: `Kick off a reconciliation run for the given account and period.`,
  inputSchema: {
    type: 'object',
    properties: {
      account_code: { type: 'string' },
      period_start: { type: 'string', format: 'date' },
      period_end: { type: 'string', format: 'date' },
    },
    required: ['account_code', 'period_start', 'period_end'],
  },
  argsSchema,
  resultSchema,
  requiresRole: 'analyst',
  async handler(args, ctx) {
    const sb = ctx.supabase;
    const { data: account, error: aerr } = await sb
      .from('accounts').select('id').eq('code', args.account_code).single();
    if (aerr || !account) return { ok: false, error: 'account not found' };
    const { data, error } = await sb
      .from('reconciliations')
      .insert({
        organization_id: ctx.organizationId,
        account_id: (account as { id: string }).id,
        period_start: args.period_start,
        period_end: args.period_end,
        status: 'pending',
      })
      .select('id')
      .single();
    if (error) return { ok: false, error: error.message };
    return { ok: true, data: { reconciliation_id: (data as { id: string }).id } };
  },
};
