import crypto from 'node:crypto';

import { env } from '@/lib/env';

/**
 * Envelope-encryption helpers. In production these calls go through AWS KMS or
 * GCP KMS to generate / unwrap a per-row data key. For local development we
 * derive a deterministic data key from a master secret in env.
 */

export interface EnvelopeCiphertext {
  v: 1;
  kid: string;             // KMS key id / alias
  iv: string;              // base64
  tag: string;             // base64 auth tag
  ct: string;              // base64 ciphertext
  ek: string;              // base64 wrapped data key
}

export async function generateDataKey(_alias: string): Promise<{
  plaintext: Buffer; ciphertext: Buffer;
}> {
  // Production: kms.generateDataKey({ KeyId, KeySpec: 'AES_256' })
  if (!env.PII_LOCAL_MASTER_KEY) {
    throw new Error('PII_LOCAL_MASTER_KEY required in dev');
  }
  const master = Buffer.from(env.PII_LOCAL_MASTER_KEY, 'base64');
  const dk = crypto.randomBytes(32);
  const wrapped = encryptAesGcm(master, dk, Buffer.alloc(0));
  return { plaintext: dk, ciphertext: wrapped };
}

export async function decryptDataKey(wrapped: Buffer): Promise<Buffer> {
  const master = Buffer.from(env.PII_LOCAL_MASTER_KEY!, 'base64');
  return decryptAesGcm(master, wrapped, Buffer.alloc(0));
}

export function encryptAesGcm(key: Buffer, plain: Buffer, aad: Buffer): Buffer {
  const iv = crypto.randomBytes(12);
  const cipher = crypto.createCipheriv('aes-256-gcm', key, iv);
  cipher.setAAD(aad);
  const ct = Buffer.concat([cipher.update(plain), cipher.final()]);
  const tag = cipher.getAuthTag();
  // Layout: 1 byte version | 12 byte iv | 16 byte tag | ciphertext
  return Buffer.concat([Buffer.from([1]), iv, tag, ct]);
}

export function decryptAesGcm(key: Buffer, blob: Buffer, aad: Buffer): Buffer {
  if (blob[0] !== 1) throw new Error('unknown envelope version');
  const iv = blob.subarray(1, 13);
  const tag = blob.subarray(13, 29);
  const ct = blob.subarray(29);
  const decipher = crypto.createDecipheriv('aes-256-gcm', key, iv);
  decipher.setAAD(aad);
  decipher.setAuthTag(tag);
  return Buffer.concat([decipher.update(ct), decipher.final()]);
}
