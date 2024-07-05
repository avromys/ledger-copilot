import * as React from 'react';

import { cn } from '@/lib/utils';

export interface TabsProps extends React.HTMLAttributes<HTMLDivElement> {}

export const Tabs = React.forwardRef<HTMLDivElement, TabsProps>(
  ({ className, ...props }, ref) => (
    <div ref={ref} data-slot="tabs" className={cn('tabs', className)} {...props} />
  ),
);
Tabs.displayName = 'Tabs';
