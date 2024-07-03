import { z } from 'zod';

import type { Tool } from './types';

const argsSchema = z.object({
  control_id: z.string(),
  artifact_kind: z.string(),
  storage_path: z.string(),
  checksum: z.string(),
});

const resultSchema = z.object({
  ok: z.boolean(),
  data: z.unknown().optional(),
  error: z.string().optional(),
});

export const exportEvidenceTool: Tool<z.infer<typeof argsSchema>, z.infer<typeof resultSchema>> = {
  name: 'export_evidence',
  description: `Collect a fresh piece of evidence for the given SOC 2 control.`,
  inputSchema: {
    type: 'object',
    properties: {
      control_id: { type: 'string' },
      artifact_kind: { type: 'string' },
      storage_path: { type: 'string' },
      checksum: { type: 'string' },
    },
    required: ['control_id', 'artifact_kind', 'storage_path', 'checksum'],
  },
  argsSchema,
  resultSchema,
  requiresRole: 'admin',
  async handler(args, ctx) {
    const { data, error } = await ctx.supabase
      .from('evidence')
      .insert({
        organization_id: ctx.organizationId,
        control_id: args.control_id,
        collected_by_kind: 'agent',
        collected_by: 'claude',
        artifact_kind: args.artifact_kind,
        storage_path: args.storage_path,
        checksum: args.checksum,
      })
      .select('id')
      .single();
    if (error) return { ok: false, error: error.message };
    return { ok: true, data: { evidence_id: (data as { id: string }).id } };
  },
};
