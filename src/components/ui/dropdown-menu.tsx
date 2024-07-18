import * as React from 'react';

import { cn } from '@/lib/utils';

export interface DropdownMenuProps extends React.HTMLAttributes<HTMLDivElement> {}

export const DropdownMenu = React.forwardRef<HTMLDivElement, DropdownMenuProps>(
  ({ className, ...props }, ref) => (
    <div ref={ref} data-slot="dropdown-menu" className={cn('dropdown-menu', className)} {...props} />
  ),
);
DropdownMenu.displayName = 'DropdownMenu';

// touch 00048
