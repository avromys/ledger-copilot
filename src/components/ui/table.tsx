import * as React from 'react';

import { cn } from '@/lib/utils';

export interface TableProps extends React.HTMLAttributes<HTMLDivElement> {}

export const Table = React.forwardRef<HTMLDivElement, TableProps>(
  ({ className, ...props }, ref) => (
    <div ref={ref} data-slot="table" className={cn('table', className)} {...props} />
  ),
);
Table.displayName = 'Table';
