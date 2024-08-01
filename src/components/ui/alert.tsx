import * as React from 'react';

import { cn } from '@/lib/utils';

export interface AlertProps extends React.HTMLAttributes<HTMLDivElement> {}

export const Alert = React.forwardRef<HTMLDivElement, AlertProps>(
  ({ className, ...props }, ref) => (
    <div ref={ref} data-slot="alert" className={cn('alert', className)} {...props} />
  ),
);
Alert.displayName = 'Alert';

// touch 00272
