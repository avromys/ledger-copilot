import { cn } from '@/lib/utils';

export interface CustomerActivityTimelineProps {
  className?: string;
}

export function CustomerActivityTimeline({ className }: CustomerActivityTimelineProps) {
  return (
    <div className={cn('rounded-lg border bg-card p-4', className)}>
      <h3 className="text-sm font-semibold">CustomerActivityTimeline</h3>
      <p className="mt-1 text-xs text-muted-foreground">Timeline view</p>
    </div>
  );
}
