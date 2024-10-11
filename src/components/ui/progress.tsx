import * as React from 'react';

import { cn } from '@/lib/utils';

export interface ProgressProps extends React.HTMLAttributes<HTMLDivElement> {}

export const Progress = React.forwardRef<HTMLDivElement, ProgressProps>(
  ({ className, ...props }, ref) => (
    <div ref={ref} data-slot="progress" className={cn('progress', className)} {...props} />
  ),
);
Progress.displayName = 'Progress';

// touch 01385
