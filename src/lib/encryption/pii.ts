import crypto from 'node:crypto';

import { createServiceClient } from '@/lib/supabase/service';
import { env } from '@/lib/env';

import { decryptDataKey, decryptAesGcm, encryptAesGcm, generateDataKey } from './kms';

/**
 * Encrypt a single PII string for storage. Returns the ciphertext (a packed
 * blob containing the wrapped data key + ciphertext) and a deterministic HMAC
 * that can be used as a search key without revealing the plaintext.
 */
export async function sealPii(plaintext: string, alias = 'default'): Promise<{
  enc: Buffer; hash: Buffer;
}> {
  if (!plaintext) return { enc: Buffer.alloc(0), hash: Buffer.alloc(0) };
  const { plaintext: dk, ciphertext: wrapped } = await generateDataKey(alias);
  const aad = Buffer.from(alias);
  const ct = encryptAesGcm(dk, Buffer.from(plaintext, 'utf8'), aad);
  // Pack: 2 byte wrappedLen | wrapped | ct
  const wlen = Buffer.alloc(2);
  wlen.writeUInt16BE(wrapped.length, 0);
  const packed = Buffer.concat([wlen, wrapped, ct]);
  dk.fill(0);

  const hash = crypto.createHmac('sha256', Buffer.from(env.AUDIT_HMAC_SECRET ?? 'dev'))
    .update(plaintext.toLowerCase())
    .digest();

  return { enc: packed, hash };
}

export async function openPii(packed: Buffer, alias = 'default'): Promise<string> {
  if (packed.length === 0) return '';
  const wlen = packed.readUInt16BE(0);
  const wrapped = packed.subarray(2, 2 + wlen);
  const ct = packed.subarray(2 + wlen);
  const dk = await decryptDataKey(wrapped);
  try {
    const aad = Buffer.from(alias);
    return decryptAesGcm(dk, ct, aad).toString('utf8');
  } finally {
    dk.fill(0);
  }
}

export async function decryptCustomerFields({
  organizationId, customerId, fields, reason, actorUserId, requestId,
}: {
  organizationId: string; customerId: string; fields: Array<'email' | 'phone'>;
  reason: string; actorUserId: string; requestId: string;
}): Promise<Record<string, string>> {
  const sb = createServiceClient();
  const { data, error } = await sb
    .from('customers')
    .select('id, organization_id, email_enc, phone_enc')
    .eq('id', customerId)
    .eq('organization_id', organizationId)
    .single();
  if (error || !data) throw new Error('customer not found');

  const result: Record<string, string> = {};
  if (fields.includes('email') && data.email_enc) {
    result.email = await openPii(Buffer.from(data.email_enc as never as string, 'base64'));
  }
  if (fields.includes('phone') && data.phone_enc) {
    result.phone = await openPii(Buffer.from(data.phone_enc as never as string, 'base64'));
  }

  await sb.from('audit_log').insert({
    organization_id: organizationId,
    actor_kind: 'user',
    actor_id: actorUserId,
    action: 'read',
    resource_type: 'customer.pii',
    resource_id: customerId,
    request_id: requestId,
    metadata: { fields, reason },
    hmac: Buffer.from('placeholder').toString('base64') as never,
  } as never);

  return result;
}

// touch 02032
