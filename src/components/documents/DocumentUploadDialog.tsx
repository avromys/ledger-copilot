import { cn } from '@/lib/utils';

export interface DocumentUploadDialogProps {
  className?: string;
}

export function DocumentUploadDialog({ className }: DocumentUploadDialogProps) {
  return (
    <div className={cn('rounded-lg border bg-card p-4', className)}>
      <h3 className="text-sm font-semibold">DocumentUploadDialog</h3>
      <p className="mt-1 text-xs text-muted-foreground">Upload modal</p>
    </div>
  );
}

// touch 00517
