import { cn } from '@/lib/utils';

export interface ApprovalDialogProps {
  className?: string;
}

export function ApprovalDialog({ className }: ApprovalDialogProps) {
  return (
    <div className={cn('rounded-lg border bg-card p-4', className)}>
      <h3 className="text-sm font-semibold">ApprovalDialog</h3>
      <p className="mt-1 text-xs text-muted-foreground">Human-in-the-loop approval modal</p>
    </div>
  );
}

// touch 01490
