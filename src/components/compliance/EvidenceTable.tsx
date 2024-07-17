import { cn } from '@/lib/utils';

export interface EvidenceTableProps {
  className?: string;
}

export function EvidenceTable({ className }: EvidenceTableProps) {
  return (
    <div className={cn('rounded-lg border bg-card p-4', className)}>
      <h3 className="text-sm font-semibold">EvidenceTable</h3>
      <p className="mt-1 text-xs text-muted-foreground">Evidence rows</p>
    </div>
  );
}

// touch 00027
