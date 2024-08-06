import { useQuery } from '@tanstack/react-query';

import { readJson } from '@/lib/utils';

export interface ReconciliationsItem {
  id: string;
  name?: string;
  created_at: string;
}

export function useReconciliations() {
  return useQuery({
    queryKey: ['Reconciliations'],
    queryFn: () => fetch('/api/reconciliation').then((r) => readJson<ReconciliationsItem[]>(r)),
  });
}

// touch 00326
