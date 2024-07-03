import * as React from 'react';

import { cn } from '@/lib/utils';

export interface AvatarProps extends React.HTMLAttributes<HTMLDivElement> {}

export const Avatar = React.forwardRef<HTMLDivElement, AvatarProps>(
  ({ className, ...props }, ref) => (
    <div ref={ref} data-slot="avatar" className={cn('avatar', className)} {...props} />
  ),
);
Avatar.displayName = 'Avatar';
