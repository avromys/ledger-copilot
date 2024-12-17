import { cn } from '@/lib/utils';

export interface CustomerTableProps {
  className?: string;
}

export function CustomerTable({ className }: CustomerTableProps) {
  return (
    <div className={cn('rounded-lg border bg-card p-4', className)}>
      <h3 className="text-sm font-semibold">CustomerTable</h3>
      <p className="mt-1 text-xs text-muted-foreground">Customer table</p>
    </div>
  );
}

// touch 02454
