import { useQuery } from '@tanstack/react-query';

import { readJson } from '@/lib/utils';

export interface DocumentsItem {
  id: string;
  name?: string;
  created_at: string;
}

export function useDocuments() {
  return useQuery({
    queryKey: ['Documents'],
    queryFn: () => fetch('/api/documents').then((r) => readJson<DocumentsItem[]>(r)),
  });
}
