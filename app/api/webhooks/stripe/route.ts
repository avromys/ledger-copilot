import { NextRequest, NextResponse } from 'next/server';

import { createClient } from '@/lib/supabase/server';
import { audit } from '@/lib/audit/logger';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

// webhooks/stripe

export async function POST(req: NextRequest) {
  const sig = req.headers.get('stripe-signature');
  if (!sig) return NextResponse.json({ message: 'missing signature' }, { status: 400 });
  // verification + handling omitted
  await audit({ actorKind: 'system', action: 'create', resourceType: 'webhook.stripe' });
  return NextResponse.json({ received: true });
}
