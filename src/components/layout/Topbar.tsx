import { cn } from '@/lib/utils';

export interface TopbarProps {
  className?: string;
}

export function Topbar({ className }: TopbarProps) {
  return (
    <div className={cn('rounded-lg border bg-card p-4', className)}>
      <h3 className="text-sm font-semibold">Topbar</h3>
      <p className="mt-1 text-xs text-muted-foreground">Top bar with user menu</p>
    </div>
  );
}
