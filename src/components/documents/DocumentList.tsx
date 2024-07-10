import { cn } from '@/lib/utils';

export interface DocumentListProps {
  className?: string;
}

export function DocumentList({ className }: DocumentListProps) {
  return (
    <div className={cn('rounded-lg border bg-card p-4', className)}>
      <h3 className="text-sm font-semibold">DocumentList</h3>
      <p className="mt-1 text-xs text-muted-foreground">Document list</p>
    </div>
  );
}
