import { cn } from '@/lib/utils';

export interface CitationsListProps {
  className?: string;
}

export function CitationsList({ className }: CitationsListProps) {
  return (
    <div className={cn('rounded-lg border bg-card p-4', className)}>
      <h3 className="text-sm font-semibold">CitationsList</h3>
      <p className="mt-1 text-xs text-muted-foreground">Inline citations panel</p>
    </div>
  );
}

// touch 00921

// touch 01270
