import { cn } from '@/lib/utils';

export interface ProposalPreviewProps {
  className?: string;
}

export function ProposalPreview({ className }: ProposalPreviewProps) {
  return (
    <div className={cn('rounded-lg border bg-card p-4', className)}>
      <h3 className="text-sm font-semibold">ProposalPreview</h3>
      <p className="mt-1 text-xs text-muted-foreground">Claude proposal preview</p>
    </div>
  );
}

// touch 00151
