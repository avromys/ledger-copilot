import { NextRequest, NextResponse } from 'next/server';

import { createClient } from '@/lib/supabase/server';
import { audit } from '@/lib/audit/logger';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

// documents/search

export async function POST(req: NextRequest) {
  const { retrieve } = await import('@/lib/rag/retriever');
  const { query, organizationId } = await req.json();
  const hits = await retrieve({ query, organizationId, topK: 8 });
  return NextResponse.json({ hits });
}

// touch 00061
