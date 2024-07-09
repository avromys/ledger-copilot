import { cn } from '@/lib/utils';

export interface ThreadListProps {
  className?: string;
}

export function ThreadList({ className }: ThreadListProps) {
  return (
    <div className={cn('rounded-lg border bg-card p-4', className)}>
      <h3 className="text-sm font-semibold">ThreadList</h3>
      <p className="mt-1 text-xs text-muted-foreground">Sidebar thread list</p>
    </div>
  );
}
