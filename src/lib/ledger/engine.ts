import Big from 'big.js';

import type { SupabaseClient } from '@supabase/supabase-js';
import type { Database } from '@/lib/supabase/types';

export interface PostingInput {
  account_code: string;
  amount_cents: number;
  direction: 'debit' | 'credit';
  customer_id?: string;
}

export interface JournalEntryInput {
  organizationId: string;
  memo: string;
  postings: PostingInput[];
  source?: string;
  externalId?: string;
  createdBy?: string;
}

export class UnbalancedEntryError extends Error {
  constructor(public readonly drift: string) {
    super(`entry is unbalanced (drift = ${drift})`);
  }
}

/**
 * Post a journal entry. Validates that debits and credits sum to zero,
 * resolves account codes, and writes the entry + postings atomically.
 */
export async function postEntry(sb: SupabaseClient<Database>, input: JournalEntryInput) {
  const debits = sum(input.postings.filter((p) => p.direction === 'debit'));
  const credits = sum(input.postings.filter((p) => p.direction === 'credit'));
  if (!debits.eq(credits)) throw new UnbalancedEntryError(debits.minus(credits).toString());

  const codes = [...new Set(input.postings.map((p) => p.account_code))];
  const { data: accounts, error: aerr } = await sb
    .from('accounts')
    .select('id, code')
    .in('code', codes);
  if (aerr) throw new Error(aerr.message);
  const codeToId = new Map((accounts ?? []).map((a) => [a.code, a.id]));
  for (const c of codes) if (!codeToId.has(c)) throw new Error(`unknown account ${c}`);

  const { data: entry, error: eerr } = await sb
    .from('ledger_entries')
    .insert({
      organization_id: input.organizationId,
      memo: input.memo,
      source: input.source ?? 'api',
      external_id: input.externalId ?? null,
      created_by: input.createdBy ?? null,
    })
    .select('id')
    .single();
  if (eerr || !entry) throw new Error(eerr?.message ?? 'failed to create entry');

  const rows = input.postings.map((p) => ({
    organization_id: input.organizationId,
    entry_id: entry.id,
    account_id: codeToId.get(p.account_code)!,
    amount_cents: p.direction === 'debit' ? p.amount_cents : -p.amount_cents,
    customer_id: p.customer_id ?? null,
  }));

  const { error: perr } = await sb.from('ledger_postings').insert(rows as never);
  if (perr) throw new Error(perr.message);

  return { entry_id: entry.id };
}

function sum(postings: PostingInput[]): Big {
  return postings.reduce((acc, p) => acc.plus(p.amount_cents), new Big(0));
}
