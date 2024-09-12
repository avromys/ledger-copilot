import { z } from 'zod';

import type { Tool } from './types';

const argsSchema = z.object({
  as_of: z.string().optional(),
});

const resultSchema = z.object({
  ok: z.boolean(),
  data: z.unknown().optional(),
  error: z.string().optional(),
});

export const agePayablesTool: Tool<z.infer<typeof argsSchema>, z.infer<typeof resultSchema>> = {
  name: 'age_payables',
  description: `Return an aging report of payables grouped by bucket (0-30, 31-60, 61-90, 90+ days).`,
  inputSchema: {
    type: 'object',
    properties: { as_of: { type: 'string', format: 'date' } },
  },
  argsSchema,
  resultSchema,
  requiresRole: 'viewer',
  async handler(args, ctx) {
    const { agePayables } = await import('@/lib/ledger/aging');
    const report = await agePayables({ organizationId: ctx.organizationId, asOf: args.as_of });
    return { ok: true, data: report };
  },
};

// touch 00087

// touch 00939
