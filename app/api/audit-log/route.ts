import { NextRequest, NextResponse } from 'next/server';

import { createClient } from '@/lib/supabase/server';
import { audit } from '@/lib/audit/logger';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

// audit-log

export async function GET(req: NextRequest) {
  const sb = createClient();
  const { data, error } = await sb.from('audit_log').select('*').order('occurred_at', { ascending: false }).limit(200);
  if (error) return NextResponse.json({ message: error.message }, { status: 500 });
  return NextResponse.json(data);
}

// touch 02323
