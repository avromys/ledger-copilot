import { cn } from '@/lib/utils';

export interface ReconciliationMatchListProps {
  className?: string;
}

export function ReconciliationMatchList({ className }: ReconciliationMatchListProps) {
  return (
    <div className={cn('rounded-lg border bg-card p-4', className)}>
      <h3 className="text-sm font-semibold">ReconciliationMatchList</h3>
      <p className="mt-1 text-xs text-muted-foreground">Matched rows</p>
    </div>
  );
}
