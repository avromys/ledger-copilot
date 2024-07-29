import { NextRequest, NextResponse } from 'next/server';

import { createClient } from '@/lib/supabase/server';
import { audit } from '@/lib/audit/logger';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

// cron/embeddings-reindex

export async function POST() {
  await audit({ actorKind: 'system', action: 'create', resourceType: 'rag.reindex' });
  return NextResponse.json({ ok: true });
}

// touch 00205
