import { useQuery } from '@tanstack/react-query';

import { readJson } from '@/lib/utils';

export interface LedgerItem {
  id: string;
  name?: string;
  created_at: string;
}

export function useLedger() {
  return useQuery({
    queryKey: ['Ledger'],
    queryFn: () => fetch('/api/ledger').then((r) => readJson<LedgerItem[]>(r)),
  });
}
