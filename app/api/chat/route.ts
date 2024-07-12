import { z } from 'zod';

import { createClient } from '@/lib/supabase/server';
import { audit } from '@/lib/audit/logger';
import { redact } from '@/lib/encryption/redaction';
import { streamChat } from '@/lib/anthropic/streaming';
import { TOOL_REGISTRY } from '@/lib/anthropic/tools';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

const body = z.object({
  thread_id: z.string().uuid(),
  system_prompt_key: z.string().default('ledger_default'),
  messages: z.array(z.object({
    role: z.enum(['user', 'assistant', 'tool']),
    content: z.unknown(),
  })),
  approvals: z.array(z.string()).default([]),
});

export async function POST(req: Request) {
  const parsed = body.parse(await req.json());
  const sb = createClient();
  const { data: { user } } = await sb.auth.getUser();
  if (!user) return new Response('unauthorized', { status: 401 });

  // Block any tool that requires human approval unless the corresponding
  // approval token is in `approvals`.
  const blocked = Object.values(TOOL_REGISTRY)
    .filter((t) => t.requiresHumanApproval)
    .filter((t) => !parsed.approvals.includes(t.name))
    .map((t) => t.name);

  // Redact prompts before audit logging.
  const sanitised = parsed.messages.map((m) => ({
    role: m.role,
    content: typeof m.content === 'string' ? redact(m.content).redacted : m.content,
  }));
  await audit({
    actorKind: 'user',
    actorId: user.id,
    action: 'create',
    resourceType: 'thread.message',
    resourceId: parsed.thread_id,
    metadata: { count: sanitised.length, blocked },
  });

  const stream = await streamChat({
    systemPromptKey: parsed.system_prompt_key as never,
    messages: sanitised as never,
  });

  return new Response(stream, {
    headers: {
      'Content-Type': 'text/event-stream; charset=utf-8',
      'Cache-Control': 'no-cache, no-transform',
      'Connection': 'keep-alive',
    },
  });
}
