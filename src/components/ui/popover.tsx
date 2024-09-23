import * as React from 'react';

import { cn } from '@/lib/utils';

export interface PopoverProps extends React.HTMLAttributes<HTMLDivElement> {}

export const Popover = React.forwardRef<HTMLDivElement, PopoverProps>(
  ({ className, ...props }, ref) => (
    <div ref={ref} data-slot="popover" className={cn('popover', className)} {...props} />
  ),
);
Popover.displayName = 'Popover';

// touch 01093
