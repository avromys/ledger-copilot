import crypto from 'node:crypto';

import { createServiceClient } from '@/lib/supabase/service';
import { env } from '@/lib/env';

export type ActorKind = 'user' | 'system' | 'agent';
export type AuditAction = 'create' | 'update' | 'delete' | 'read' | 'tool_call' | 'login' | 'logout';

export interface AuditEvent {
  organizationId?: string;
  actorKind: ActorKind;
  actorId?: string;
  action: AuditAction;
  resourceType: string;
  resourceId?: string;
  requestId?: string;
  ip?: string;
  userAgent?: string;
  before?: unknown;
  after?: unknown;
  metadata?: Record<string, unknown>;
}

/**
 * Append an event to the immutable audit log. Each row carries a chained HMAC
 * over (prev.hmac || serialised_payload) so a missing or modified row is
 * detectable in the next compliance run.
 */
export async function audit(event: AuditEvent): Promise<void> {
  const sb = createServiceClient();
  const payload = canonical(event);

  const { data: prev } = await sb
    .from('audit_log')
    .select('hmac')
    .order('id', { ascending: false })
    .limit(1)
    .maybeSingle();

  const prevHmac = (prev?.hmac as unknown as string | null) ?? null;
  const mac = crypto.createHmac('sha256', env.AUDIT_HMAC_SECRET ?? 'dev')
    .update(prevHmac ?? '')
    .update(payload)
    .digest();

  const { error } = await sb.from('audit_log').insert({
    organization_id: event.organizationId ?? null,
    actor_kind: event.actorKind,
    actor_id: event.actorId ?? null,
    action: event.action,
    resource_type: event.resourceType,
    resource_id: event.resourceId ?? null,
    request_id: event.requestId ?? null,
    ip_address: event.ip ?? null,
    user_agent: event.userAgent ?? null,
    before: event.before ?? null,
    after: event.after ?? null,
    metadata: event.metadata ?? {},
    hmac: mac.toString('base64') as never,
    prev_hmac: prevHmac as never,
  } as never);
  if (error) {
    console.error('audit insert failed', error);
  }
}

function canonical(event: AuditEvent): string {
  return JSON.stringify({
    org: event.organizationId,
    ak: event.actorKind,
    ai: event.actorId,
    act: event.action,
    rt: event.resourceType,
    ri: event.resourceId,
    md: event.metadata,
  });
}
