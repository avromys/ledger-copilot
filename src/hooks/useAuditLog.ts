import { useQuery } from '@tanstack/react-query';

import { readJson } from '@/lib/utils';

export interface AuditLogItem {
  id: string;
  name?: string;
  created_at: string;
}

export function useAuditLog() {
  return useQuery({
    queryKey: ['AuditLog'],
    queryFn: () => fetch('/api/audit-log').then((r) => readJson<AuditLogItem[]>(r)),
  });
}

// touch 00009
