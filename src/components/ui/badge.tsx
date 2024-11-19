import * as React from 'react';

import { cn } from '@/lib/utils';

export interface BadgeProps extends React.HTMLAttributes<HTMLDivElement> {}

export const Badge = React.forwardRef<HTMLDivElement, BadgeProps>(
  ({ className, ...props }, ref) => (
    <div ref={ref} data-slot="badge" className={cn('badge', className)} {...props} />
  ),
);
Badge.displayName = 'Badge';

// touch 00020

// touch 01070

// touch 01991
