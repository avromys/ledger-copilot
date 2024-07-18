import type Anthropic from '@anthropic-ai/sdk';

import { anthropic, MODELS } from './client';
import { SYSTEM_PROMPTS, type SystemPromptKey } from './prompts';
import { toolSpecs } from './tools';

/**
 * Stream a Claude response back to the client as Server-Sent Events.
 * Tool calls are surfaced to the front-end as `event: tool_use` events so the
 * UI can show pending tool invocations live.
 */
export async function streamChat({
  systemPromptKey,
  messages,
  signal,
}: {
  systemPromptKey: SystemPromptKey;
  messages: Anthropic.MessageParam[];
  signal?: AbortSignal;
}): Promise<ReadableStream<Uint8Array>> {
  const encoder = new TextEncoder();
  const stream = anthropic().messages.stream(
    {
      model: MODELS.default,
      max_tokens: 2048,
      system: SYSTEM_PROMPTS[systemPromptKey],
      tools: toolSpecs(),
      messages,
    },
    { signal },
  );

  return new ReadableStream({
    async start(controller) {
      const send = (event: string, data: unknown) => {
        controller.enqueue(
          encoder.encode(`event: ${event}\ndata: ${JSON.stringify(data)}\n\n`),
        );
      };

      stream.on('text', (text) => send('text', { text }));
      stream.on('contentBlock', (block) => {
        if (block.type === 'tool_use') send('tool_use', block);
      });
      stream.on('error', (err) => send('error', { message: err.message }));
      stream.on('finalMessage', (msg) => send('done', { usage: msg.usage }));
      await stream.done().catch(() => undefined);
      controller.close();
    },
  });
}

// touch 00075
