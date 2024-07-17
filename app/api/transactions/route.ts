import { NextRequest, NextResponse } from 'next/server';

import { createClient } from '@/lib/supabase/server';
import { audit } from '@/lib/audit/logger';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

// transactions

export async function GET(req: NextRequest) {
  const sb = createClient();
  const { data, error } = await sb.from('transactions').select('*').order('occurred_at', { ascending: false }).limit(100);
  if (error) return NextResponse.json({ message: error.message }, { status: 500 });
  return NextResponse.json(data);
}

// touch 00028
