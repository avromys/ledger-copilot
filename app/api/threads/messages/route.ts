import { NextRequest, NextResponse } from 'next/server';

import { createClient } from '@/lib/supabase/server';
import { audit } from '@/lib/audit/logger';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

// threads/messages

export async function GET(req: NextRequest) {
  const sb = createClient();
  const url = new URL(req.url);
  const threadId = url.searchParams.get('thread_id');
  if (!threadId) return NextResponse.json({ message: 'thread_id required' }, { status: 400 });
  const { data, error } = await sb.from('messages').select('*').eq('thread_id', threadId).order('created_at');
  if (error) return NextResponse.json({ message: error.message }, { status: 500 });
  return NextResponse.json(data);
}

// touch 01781
