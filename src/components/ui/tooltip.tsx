import * as React from 'react';

import { cn } from '@/lib/utils';

export interface TooltipProps extends React.HTMLAttributes<HTMLDivElement> {}

export const Tooltip = React.forwardRef<HTMLDivElement, TooltipProps>(
  ({ className, ...props }, ref) => (
    <div ref={ref} data-slot="tooltip" className={cn('tooltip', className)} {...props} />
  ),
);
Tooltip.displayName = 'Tooltip';

// touch 01347

// touch 01421

// touch 02165
