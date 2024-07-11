import { useQuery } from '@tanstack/react-query';

import { readJson } from '@/lib/utils';

export interface EvidenceItem {
  id: string;
  name?: string;
  created_at: string;
}

export function useEvidence() {
  return useQuery({
    queryKey: ['Evidence'],
    queryFn: () => fetch('/api/compliance/evidence').then((r) => readJson<EvidenceItem[]>(r)),
  });
}
