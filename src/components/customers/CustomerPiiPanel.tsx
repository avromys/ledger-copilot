import { cn } from '@/lib/utils';

export interface CustomerPiiPanelProps {
  className?: string;
}

export function CustomerPiiPanel({ className }: CustomerPiiPanelProps) {
  return (
    <div className={cn('rounded-lg border bg-card p-4', className)}>
      <h3 className="text-sm font-semibold">CustomerPiiPanel</h3>
      <p className="mt-1 text-xs text-muted-foreground">Reveal-with-approval panel</p>
    </div>
  );
}
