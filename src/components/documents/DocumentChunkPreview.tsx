import { cn } from '@/lib/utils';

export interface DocumentChunkPreviewProps {
  className?: string;
}

export function DocumentChunkPreview({ className }: DocumentChunkPreviewProps) {
  return (
    <div className={cn('rounded-lg border bg-card p-4', className)}>
      <h3 className="text-sm font-semibold">DocumentChunkPreview</h3>
      <p className="mt-1 text-xs text-muted-foreground">Chunk preview</p>
    </div>
  );
}
