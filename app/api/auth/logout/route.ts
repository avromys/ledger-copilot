import { NextRequest, NextResponse } from 'next/server';

import { createClient } from '@/lib/supabase/server';
import { audit } from '@/lib/audit/logger';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

// auth/logout

export async function POST() {
  const sb = createClient();
  await sb.auth.signOut();
  await audit({ actorKind: 'user', action: 'logout', resourceType: 'session' });
  return NextResponse.json({ ok: true });
}

// touch 00240

// touch 01463

// touch 02039
