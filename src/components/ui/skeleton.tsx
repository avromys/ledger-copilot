import * as React from 'react';

import { cn } from '@/lib/utils';

export interface SkeletonProps extends React.HTMLAttributes<HTMLDivElement> {}

export const Skeleton = React.forwardRef<HTMLDivElement, SkeletonProps>(
  ({ className, ...props }, ref) => (
    <div ref={ref} data-slot="skeleton" className={cn('skeleton', className)} {...props} />
  ),
);
Skeleton.displayName = 'Skeleton';

// touch 01400
