import { useQuery } from '@tanstack/react-query';

import { readJson } from '@/lib/utils';

export interface ThreadsItem {
  id: string;
  name?: string;
  created_at: string;
}

export function useThreads() {
  return useQuery({
    queryKey: ['Threads'],
    queryFn: () => fetch('/api/threads').then((r) => readJson<ThreadsItem[]>(r)),
  });
}
