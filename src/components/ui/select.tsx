import * as React from 'react';

import { cn } from '@/lib/utils';

export interface SelectProps extends React.HTMLAttributes<HTMLDivElement> {}

export const Select = React.forwardRef<HTMLDivElement, SelectProps>(
  ({ className, ...props }, ref) => (
    <div ref={ref} data-slot="select" className={cn('select', className)} {...props} />
  ),
);
Select.displayName = 'Select';

// touch 00286
