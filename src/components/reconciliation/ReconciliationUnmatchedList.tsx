import { cn } from '@/lib/utils';

export interface ReconciliationUnmatchedListProps {
  className?: string;
}

export function ReconciliationUnmatchedList({ className }: ReconciliationUnmatchedListProps) {
  return (
    <div className={cn('rounded-lg border bg-card p-4', className)}>
      <h3 className="text-sm font-semibold">ReconciliationUnmatchedList</h3>
      <p className="mt-1 text-xs text-muted-foreground">Unmatched rows</p>
    </div>
  );
}
