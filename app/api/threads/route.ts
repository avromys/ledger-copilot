import { NextRequest, NextResponse } from 'next/server';

import { createClient } from '@/lib/supabase/server';
import { audit } from '@/lib/audit/logger';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

// threads

export async function POST(req: NextRequest) {
  const sb = createClient();
  const body = await req.json();
  const { data, error } = await sb.from('threads').insert(body).select('id').single();
  if (error) return NextResponse.json({ message: error.message }, { status: 500 });
  return NextResponse.json(data);
}

// touch 00047

// touch 02526
