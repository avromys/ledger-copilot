import { z } from 'zod';

import type { Tool } from './types';

const argsSchema = z.object({
  control_id: z.string(),
});

const resultSchema = z.object({
  ok: z.boolean(),
  data: z.unknown().optional(),
  error: z.string().optional(),
});

export const explainControlTool: Tool<z.infer<typeof argsSchema>, z.infer<typeof resultSchema>> = {
  name: 'explain_control',
  description: `Explain a SOC 2 control in plain language with the org's current status.`,
  inputSchema: {
    type: 'object',
    properties: { control_id: { type: 'string' } },
    required: ['control_id'],
  },
  argsSchema,
  resultSchema,
  requiresRole: 'viewer',
  async handler(args, ctx) {
    const { data, error } = await ctx.supabase
      .from('controls')
      .select('control_id, category, description, status, last_reviewed_at')
      .eq('control_id', args.control_id)
      .single();
    if (error) return { ok: false, error: error.message };
    return { ok: true, data };
  },
};
