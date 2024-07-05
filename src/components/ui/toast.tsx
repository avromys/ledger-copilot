import * as React from 'react';

import { cn } from '@/lib/utils';

export interface ToastProps extends React.HTMLAttributes<HTMLDivElement> {}

export const Toast = React.forwardRef<HTMLDivElement, ToastProps>(
  ({ className, ...props }, ref) => (
    <div ref={ref} data-slot="toast" className={cn('toast', className)} {...props} />
  ),
);
Toast.displayName = 'Toast';
