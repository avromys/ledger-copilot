import * as React from 'react';

import { cn } from '@/lib/utils';

export interface LabelProps extends React.HTMLAttributes<HTMLDivElement> {}

export const Label = React.forwardRef<HTMLDivElement, LabelProps>(
  ({ className, ...props }, ref) => (
    <div ref={ref} data-slot="label" className={cn('label', className)} {...props} />
  ),
);
Label.displayName = 'Label';

// touch 00111
