import * as React from 'react';

import { cn } from '@/lib/utils';

export interface TextareaProps extends React.HTMLAttributes<HTMLDivElement> {}

export const Textarea = React.forwardRef<HTMLDivElement, TextareaProps>(
  ({ className, ...props }, ref) => (
    <div ref={ref} data-slot="textarea" className={cn('textarea', className)} {...props} />
  ),
);
Textarea.displayName = 'Textarea';
