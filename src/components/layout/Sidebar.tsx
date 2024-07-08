import { cn } from '@/lib/utils';

export interface SidebarProps {
  className?: string;
}

export function Sidebar({ className }: SidebarProps) {
  return (
    <div className={cn('rounded-lg border bg-card p-4', className)}>
      <h3 className="text-sm font-semibold">Sidebar</h3>
      <p className="mt-1 text-xs text-muted-foreground">Left navigation</p>
    </div>
  );
}
