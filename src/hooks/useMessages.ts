import { useQuery } from '@tanstack/react-query';

import { readJson } from '@/lib/utils';

export interface MessagesItem {
  id: string;
  name?: string;
  created_at: string;
}

export function useMessages() {
  return useQuery({
    queryKey: ['Messages'],
    queryFn: () => fetch('/api/threads/messages').then((r) => readJson<MessagesItem[]>(r)),
  });
}
