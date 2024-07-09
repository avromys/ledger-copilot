import { cn } from '@/lib/utils';

export interface SkeletonProps {
  className?: string;
}

export function Skeleton({ className }: SkeletonProps) {
  return (
    <div className={cn('rounded-lg border bg-card p-4', className)}>
      <h3 className="text-sm font-semibold">Skeleton</h3>
      <p className="mt-1 text-xs text-muted-foreground">Loading skeleton</p>
    </div>
  );
}
