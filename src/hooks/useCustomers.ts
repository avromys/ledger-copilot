import { useQuery } from '@tanstack/react-query';

import { readJson } from '@/lib/utils';

export interface CustomersItem {
  id: string;
  name?: string;
  created_at: string;
}

export function useCustomers() {
  return useQuery({
    queryKey: ['Customers'],
    queryFn: () => fetch('/api/customers').then((r) => readJson<CustomersItem[]>(r)),
  });
}
