import { NextRequest, NextResponse } from 'next/server';

import { createClient } from '@/lib/supabase/server';
import { audit } from '@/lib/audit/logger';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

// cron/audit-export

export async function POST() {
  await audit({ actorKind: 'system', action: 'create', resourceType: 'audit.export' });
  return NextResponse.json({ ok: true });
}
