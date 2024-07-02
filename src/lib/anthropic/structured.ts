import type Anthropic from '@anthropic-ai/sdk';
import { z, type ZodSchema } from 'zod';

import { anthropic, MODELS } from './client';

/**
 * Run a Claude call that is forced to return data conforming to a Zod schema.
 *
 * We do this by exposing a single 'respond' tool whose input schema is the JSON
 * Schema derived from the Zod schema, and using tool_choice to make the model
 * call that tool exactly once. The model output is then validated client-side.
 */
export async function structuredOutput<T>({
  schema,
  schemaName,
  system,
  user,
  model = MODELS.default,
}: {
  schema: ZodSchema<T>;
  schemaName: string;
  system: string;
  user: string;
  model?: string;
}): Promise<T> {
  const jsonSchema = zodToJsonSchema(schema);
  const response = await anthropic().messages.create({
    model,
    max_tokens: 2048,
    system,
    tools: [
      {
        name: schemaName,
        description: `Return the result strictly matching the ${schemaName} schema.`,
        input_schema: jsonSchema as Anthropic.Tool.InputSchema,
      },
    ],
    tool_choice: { type: 'tool', name: schemaName },
    messages: [{ role: 'user', content: user }],
  });

  const toolUse = response.content.find((c) => c.type === 'tool_use');
  if (!toolUse || toolUse.type !== 'tool_use') {
    throw new Error(`Claude did not call ${schemaName}`);
  }

  return schema.parse(toolUse.input);
}

/** Trivial Zod → JSON Schema converter — supports the subset we actually use. */
function zodToJsonSchema(schema: ZodSchema): Record<string, unknown> {
  const def = (schema as unknown as { _def: { typeName: string } })._def;
  switch (def.typeName) {
    case 'ZodString':
      return { type: 'string' };
    case 'ZodNumber':
      return { type: 'number' };
    case 'ZodBoolean':
      return { type: 'boolean' };
    case 'ZodArray':
      return {
        type: 'array',
        items: zodToJsonSchema((schema as unknown as { element: ZodSchema }).element),
      };
    case 'ZodObject': {
      const shape = (schema as unknown as { shape: Record<string, ZodSchema> }).shape;
      const properties: Record<string, unknown> = {};
      const required: string[] = [];
      for (const [k, v] of Object.entries(shape)) {
        properties[k] = zodToJsonSchema(v);
        if (!(v as unknown as { isOptional?: () => boolean }).isOptional?.()) {
          required.push(k);
        }
      }
      return { type: 'object', properties, required, additionalProperties: false };
    }
    default:
      return {};
  }
}

export const StructuredSchemas = {
  ReconciliationReport: z.object({
    period: z.object({ from: z.string(), to: z.string() }),
    matched: z.number(),
    unmatched: z.number(),
    proposals: z.array(z.object({
      account_code: z.string(),
      amount_cents: z.number(),
      direction: z.string(),
      memo: z.string(),
      confidence: z.number(),
    })),
  }),

  PolicyAnswer: z.object({
    answer: z.string(),
    citations: z.array(z.object({
      document_id: z.string(),
      chunk_id: z.string(),
      page: z.number().optional(),
      span: z.string(),
    })),
  }),

  CustomerSummary: z.object({
    customer_id: z.string(),
    lifetime_value_cents: z.number(),
    open_invoices: z.number(),
    risk_flags: z.array(z.string()),
  }),
};
