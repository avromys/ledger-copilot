import { NextRequest, NextResponse } from 'next/server';

import { createClient } from '@/lib/supabase/server';
import { audit } from '@/lib/audit/logger';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

// cron/soc2-evidence

export async function POST() {
  await audit({ actorKind: 'system', action: 'create', resourceType: 'soc2.evidence' });
  return NextResponse.json({ ok: true });
}

// touch 01027
