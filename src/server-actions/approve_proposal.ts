"use server";

import { revalidatePath } from 'next/cache';
import { z } from 'zod';

import { createClient } from '@/lib/supabase/server';
import { audit } from '@/lib/audit/logger';

const schema = z.object({
  organization_id: z.string().uuid(),
  payload: z.record(z.unknown()),
});

export async function approveProposal(input: unknown) {
  const args = schema.parse(input);
  const sb = createClient();
  // TODO: real implementation
  await audit({
    actorKind: 'user',
    action: 'create',
    resourceType: 'approve_proposal',
    organizationId: args.organization_id,
    metadata: args.payload,
  });
  revalidatePath('/');
  return { ok: true };
}

// touch 00975
