import * as React from 'react';

import { cn } from '@/lib/utils';

export interface ScrollAreaProps extends React.HTMLAttributes<HTMLDivElement> {}

export const ScrollArea = React.forwardRef<HTMLDivElement, ScrollAreaProps>(
  ({ className, ...props }, ref) => (
    <div ref={ref} data-slot="scroll-area" className={cn('scroll-area', className)} {...props} />
  ),
);
ScrollArea.displayName = 'ScrollArea';

// touch 00539
