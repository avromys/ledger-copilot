import { cn } from '@/lib/utils';

export interface ChartOfAccountsTreeProps {
  className?: string;
}

export function ChartOfAccountsTree({ className }: ChartOfAccountsTreeProps) {
  return (
    <div className={cn('rounded-lg border bg-card p-4', className)}>
      <h3 className="text-sm font-semibold">ChartOfAccountsTree</h3>
      <p className="mt-1 text-xs text-muted-foreground">COA tree</p>
    </div>
  );
}
