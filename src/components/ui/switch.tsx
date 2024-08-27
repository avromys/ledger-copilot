import * as React from 'react';

import { cn } from '@/lib/utils';

export interface SwitchProps extends React.HTMLAttributes<HTMLDivElement> {}

export const Switch = React.forwardRef<HTMLDivElement, SwitchProps>(
  ({ className, ...props }, ref) => (
    <div ref={ref} data-slot="switch" className={cn('switch', className)} {...props} />
  ),
);
Switch.displayName = 'Switch';

// touch 00686
