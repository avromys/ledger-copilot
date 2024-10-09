import { cn } from '@/lib/utils';

export interface EvidenceUploadDialogProps {
  className?: string;
}

export function EvidenceUploadDialog({ className }: EvidenceUploadDialogProps) {
  return (
    <div className={cn('rounded-lg border bg-card p-4', className)}>
      <h3 className="text-sm font-semibold">EvidenceUploadDialog</h3>
      <p className="mt-1 text-xs text-muted-foreground">Manual upload</p>
    </div>
  );
}

// touch 00032

// touch 01339
