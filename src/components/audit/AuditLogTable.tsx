import { cn } from '@/lib/utils';

export interface AuditLogTableProps {
  className?: string;
}

export function AuditLogTable({ className }: AuditLogTableProps) {
  return (
    <div className={cn('rounded-lg border bg-card p-4', className)}>
      <h3 className="text-sm font-semibold">AuditLogTable</h3>
      <p className="mt-1 text-xs text-muted-foreground">Audit table</p>
    </div>
  );
}
