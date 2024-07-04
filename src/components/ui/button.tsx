import * as React from 'react';

import { cn } from '@/lib/utils';

export interface ButtonProps extends React.HTMLAttributes<HTMLDivElement> {}

export const Button = React.forwardRef<HTMLDivElement, ButtonProps>(
  ({ className, ...props }, ref) => (
    <div ref={ref} data-slot="button" className={cn('button', className)} {...props} />
  ),
);
Button.displayName = 'Button';
