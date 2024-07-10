import { cn } from '@/lib/utils';

export interface AuditChainBadgeProps {
  className?: string;
}

export function AuditChainBadge({ className }: AuditChainBadgeProps) {
  return (
    <div className={cn('rounded-lg border bg-card p-4', className)}>
      <h3 className="text-sm font-semibold">AuditChainBadge</h3>
      <p className="mt-1 text-xs text-muted-foreground">Chain integrity badge</p>
    </div>
  );
}
