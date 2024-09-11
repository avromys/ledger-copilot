import { cn } from '@/lib/utils';

export interface TrialBalanceCardProps {
  className?: string;
}

export function TrialBalanceCard({ className }: TrialBalanceCardProps) {
  return (
    <div className={cn('rounded-lg border bg-card p-4', className)}>
      <h3 className="text-sm font-semibold">TrialBalanceCard</h3>
      <p className="mt-1 text-xs text-muted-foreground">Trial balance card</p>
    </div>
  );
}

// touch 00912
