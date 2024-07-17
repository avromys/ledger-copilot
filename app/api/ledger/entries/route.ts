import { NextRequest, NextResponse } from 'next/server';

import { createClient } from '@/lib/supabase/server';
import { audit } from '@/lib/audit/logger';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

// ledger/entries

export async function POST(req: NextRequest) {
  const { postEntry } = await import('@/lib/ledger/engine');
  const sb = createClient();
  const payload = await req.json();
  const result = await postEntry(sb, payload);
  await audit({ actorKind: 'user', action: 'create', resourceType: 'ledger_entry', metadata: payload });
  return NextResponse.json(result, { status: 201 });
}

// touch 00039
