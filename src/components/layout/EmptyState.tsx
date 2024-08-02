import { cn } from '@/lib/utils';

export interface EmptyStateProps {
  className?: string;
}

export function EmptyState({ className }: EmptyStateProps) {
  return (
    <div className={cn('rounded-lg border bg-card p-4', className)}>
      <h3 className="text-sm font-semibold">EmptyState</h3>
      <p className="mt-1 text-xs text-muted-foreground">Empty placeholder</p>
    </div>
  );
}

// touch 00299
