import * as React from 'react';

import { cn } from '@/lib/utils';

export interface CheckboxProps extends React.HTMLAttributes<HTMLDivElement> {}

export const Checkbox = React.forwardRef<HTMLDivElement, CheckboxProps>(
  ({ className, ...props }, ref) => (
    <div ref={ref} data-slot="checkbox" className={cn('checkbox', className)} {...props} />
  ),
);
Checkbox.displayName = 'Checkbox';
