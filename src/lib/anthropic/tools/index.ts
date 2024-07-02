import type Anthropic from '@anthropic-ai/sdk';

import { lookupCustomerTool } from './tools/lookup-customer';
import { lookupAccountTool } from './tools/lookup-account';
import { listTransactionsTool } from './tools/list-transactions';
import { proposeJournalEntryTool } from './tools/propose-journal-entry';
import { runReconciliationTool } from './tools/run-reconciliation';
import { ragSearchTool } from './tools/rag-search';
import { exportEvidenceTool } from './tools/export-evidence';
import { requestPiiTool } from './tools/request-pii';
import { explainControlTool } from './tools/explain-control';
import { agePayablesTool } from './tools/age-payables';
import { generateInvoiceTool } from './tools/generate-invoice';
import { matchTransactionTool } from './tools/match-transaction';

import type { Tool } from './tools/types';

export const TOOL_REGISTRY: Record<string, Tool> = {
  lookup_customer: lookupCustomerTool,
  lookup_account: lookupAccountTool,
  list_transactions: listTransactionsTool,
  propose_journal_entry: proposeJournalEntryTool,
  run_reconciliation: runReconciliationTool,
  rag_search: ragSearchTool,
  export_evidence: exportEvidenceTool,
  request_pii: requestPiiTool,
  explain_control: explainControlTool,
  age_payables: agePayablesTool,
  generate_invoice: generateInvoiceTool,
  match_transaction: matchTransactionTool,
};

export function toolSpecs(): Anthropic.Tool[] {
  return Object.values(TOOL_REGISTRY).map((t) => ({
    name: t.name,
    description: t.description,
    input_schema: t.inputSchema as Anthropic.Tool.InputSchema,
  }));
}

export type ToolName = keyof typeof TOOL_REGISTRY;
