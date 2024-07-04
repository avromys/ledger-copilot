import * as React from 'react';

import { cn } from '@/lib/utils';

export interface CommandProps extends React.HTMLAttributes<HTMLDivElement> {}

export const Command = React.forwardRef<HTMLDivElement, CommandProps>(
  ({ className, ...props }, ref) => (
    <div ref={ref} data-slot="command" className={cn('command', className)} {...props} />
  ),
);
Command.displayName = 'Command';
