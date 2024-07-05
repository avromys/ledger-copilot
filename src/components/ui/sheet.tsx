import * as React from 'react';

import { cn } from '@/lib/utils';

export interface SheetProps extends React.HTMLAttributes<HTMLDivElement> {}

export const Sheet = React.forwardRef<HTMLDivElement, SheetProps>(
  ({ className, ...props }, ref) => (
    <div ref={ref} data-slot="sheet" className={cn('sheet', className)} {...props} />
  ),
);
Sheet.displayName = 'Sheet';
