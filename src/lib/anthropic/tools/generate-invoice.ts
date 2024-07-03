import { z } from 'zod';

import type { Tool } from './types';

const argsSchema = z.object({
  customer_id: z.string(),
  line_items: z.array(z.object({
    description: z.string(),
    quantity: z.number().int().min(1),
    unit_price_cents: z.number().int(),
  })).min(1),
});

const resultSchema = z.object({
  ok: z.boolean(),
  data: z.unknown().optional(),
  error: z.string().optional(),
});

export const generateInvoiceTool: Tool<z.infer<typeof argsSchema>, z.infer<typeof resultSchema>> = {
  name: 'generate_invoice',
  description: `Draft an invoice for the given customer. Returns a draft id; the human must approve to send.`,
  inputSchema: {
    type: 'object',
    properties: {
      customer_id: { type: 'string' },
      line_items: {
        type: 'array', minItems: 1,
        items: {
          type: 'object',
          required: ['description','quantity','unit_price_cents'],
          properties: {
            description: { type: 'string' },
            quantity: { type: 'integer', minimum: 1 },
            unit_price_cents: { type: 'integer' },
          },
        },
      },
    },
    required: ['customer_id', 'line_items'],
  },
  argsSchema,
  resultSchema,
  requiresRole: 'analyst',
  async handler(args, ctx) {
    const total = args.line_items.reduce((s, l) => s + l.quantity * l.unit_price_cents, 0);
    return {
      ok: true,
      data: { draft: { customer_id: args.customer_id, lines: args.line_items, total_cents: total } },
    };
  },
};
