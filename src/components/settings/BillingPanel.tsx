import { cn } from '@/lib/utils';

export interface BillingPanelProps {
  className?: string;
}

export function BillingPanel({ className }: BillingPanelProps) {
  return (
    <div className={cn('rounded-lg border bg-card p-4', className)}>
      <h3 className="text-sm font-semibold">BillingPanel</h3>
      <p className="mt-1 text-xs text-muted-foreground">Stripe billing panel</p>
    </div>
  );
}
