import { z } from 'zod';

import type { Tool } from './types';

const argsSchema = z.object({
  customer_id: z.string(),
  fields: z.array(z.enum(['email','phone'])).min(1),
  reason: z.string().min(8),
});

const resultSchema = z.object({
  ok: z.boolean(),
  data: z.unknown().optional(),
  error: z.string().optional(),
});

export const requestPiiTool: Tool<z.infer<typeof argsSchema>, z.infer<typeof resultSchema>> = {
  name: 'request_pii',
  description: `Request decryption of PII columns for a specific customer. Always logged in the audit trail.`,
  inputSchema: {
    type: 'object',
    properties: {
      customer_id: { type: 'string' },
      fields: { type: 'array', items: { type: 'string', enum: ['email','phone'] }, minItems: 1 },
      reason: { type: 'string', minLength: 8 },
    },
    required: ['customer_id', 'fields', 'reason'],
  },
  argsSchema,
  resultSchema,
  requiresRole: 'analyst',
  requiresHumanApproval: true,
  async handler(args, ctx) {
    const { decryptCustomerFields } = await import('@/lib/encryption/pii');
    const result = await decryptCustomerFields({
      organizationId: ctx.organizationId,
      customerId: args.customer_id,
      fields: args.fields,
      reason: args.reason,
      actorUserId: ctx.userId,
      requestId: ctx.requestId,
    });
    return { ok: true, data: { values: result } };
  },
};

// touch 00704
