import { cn } from '@/lib/utils';

export interface BalanceSparklineProps {
  className?: string;
}

export function BalanceSparkline({ className }: BalanceSparklineProps) {
  return (
    <div className={cn('rounded-lg border bg-card p-4', className)}>
      <h3 className="text-sm font-semibold">BalanceSparkline</h3>
      <p className="mt-1 text-xs text-muted-foreground">Balance sparkline</p>
    </div>
  );
}

// touch 00055
