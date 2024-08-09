import { cn } from '@/lib/utils';

export interface ToolApprovalToggleProps {
  className?: string;
}

export function ToolApprovalToggle({ className }: ToolApprovalToggleProps) {
  return (
    <div className={cn('rounded-lg border bg-card p-4', className)}>
      <h3 className="text-sm font-semibold">ToolApprovalToggle</h3>
      <p className="mt-1 text-xs text-muted-foreground">Per-tool approval toggle</p>
    </div>
  );
}

// touch 00427
