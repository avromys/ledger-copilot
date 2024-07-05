import * as React from 'react';

import { cn } from '@/lib/utils';

export interface ToggleProps extends React.HTMLAttributes<HTMLDivElement> {}

export const Toggle = React.forwardRef<HTMLDivElement, ToggleProps>(
  ({ className, ...props }, ref) => (
    <div ref={ref} data-slot="toggle" className={cn('toggle', className)} {...props} />
  ),
);
Toggle.displayName = 'Toggle';
