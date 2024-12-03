import { useQuery } from '@tanstack/react-query';

import { readJson } from '@/lib/utils';

export interface TransactionsItem {
  id: string;
  name?: string;
  created_at: string;
}

export function useTransactions() {
  return useQuery({
    queryKey: ['Transactions'],
    queryFn: () => fetch('/api/transactions').then((r) => readJson<TransactionsItem[]>(r)),
  });
}

// touch 00546

// touch 02242
