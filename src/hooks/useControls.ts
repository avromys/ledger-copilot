import { useQuery } from '@tanstack/react-query';

import { readJson } from '@/lib/utils';

export interface ControlsItem {
  id: string;
  name?: string;
  created_at: string;
}

export function useControls() {
  return useQuery({
    queryKey: ['Controls'],
    queryFn: () => fetch('/api/compliance/controls').then((r) => readJson<ControlsItem[]>(r)),
  });
}
