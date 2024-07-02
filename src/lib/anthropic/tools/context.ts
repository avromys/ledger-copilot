import type { SupabaseClient } from '@supabase/supabase-js';

import type { Database } from '@/lib/supabase/types';

export interface ToolContext {
  organizationId: string;
  userId: string;
  role: 'viewer' | 'analyst' | 'admin' | 'owner';
  supabase: SupabaseClient<Database>;
  /** Confirmation tokens the user passed in for irreversible operations. */
  approvalTokens: ReadonlySet<string>;
  /** Used to log every tool call for audit. */
  requestId: string;
}
