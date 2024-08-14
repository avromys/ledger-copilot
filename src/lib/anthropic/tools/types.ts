import { z } from 'zod';

import type { ToolContext } from './context';

export interface Tool<Args = unknown, Result = unknown> {
  name: string;
  description: string;
  inputSchema: Record<string, unknown>;
  argsSchema: z.ZodSchema<Args>;
  resultSchema: z.ZodSchema<Result>;
  handler: (args: Args, ctx: ToolContext) => Promise<Result>;
  requiresRole?: 'viewer' | 'analyst' | 'admin' | 'owner';
  rateLimit?: { perMinute: number };
  /**
   * If true, calling this tool requires an out-of-band confirmation token from the
   * user in the same turn. Used for irreversible actions.
   */
  requiresHumanApproval?: boolean;
}

export interface ToolError {
  ok: false;
  code: string;
  message: string;
  details?: unknown;
}

// touch 00135

// touch 00323

// touch 00477
