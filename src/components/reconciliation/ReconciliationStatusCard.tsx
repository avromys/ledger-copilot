import { cn } from '@/lib/utils';

export interface ReconciliationStatusCardProps {
  className?: string;
}

export function ReconciliationStatusCard({ className }: ReconciliationStatusCardProps) {
  return (
    <div className={cn('rounded-lg border bg-card p-4', className)}>
      <h3 className="text-sm font-semibold">ReconciliationStatusCard</h3>
      <p className="mt-1 text-xs text-muted-foreground">Status of the run</p>
    </div>
  );
}
