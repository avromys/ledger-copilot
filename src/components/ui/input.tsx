import * as React from 'react';

import { cn } from '@/lib/utils';

export interface InputProps extends React.HTMLAttributes<HTMLDivElement> {}

export const Input = React.forwardRef<HTMLDivElement, InputProps>(
  ({ className, ...props }, ref) => (
    <div ref={ref} data-slot="input" className={cn('input', className)} {...props} />
  ),
);
Input.displayName = 'Input';

// touch 02103
