import * as React from 'react';

import { cn } from '@/lib/utils';

export interface DialogProps extends React.HTMLAttributes<HTMLDivElement> {}

export const Dialog = React.forwardRef<HTMLDivElement, DialogProps>(
  ({ className, ...props }, ref) => (
    <div ref={ref} data-slot="dialog" className={cn('dialog', className)} {...props} />
  ),
);
Dialog.displayName = 'Dialog';
