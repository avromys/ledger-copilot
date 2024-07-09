import { cn } from '@/lib/utils';

export interface PostingRowProps {
  className?: string;
}

export function PostingRow({ className }: PostingRowProps) {
  return (
    <div className={cn('rounded-lg border bg-card p-4', className)}>
      <h3 className="text-sm font-semibold">PostingRow</h3>
      <p className="mt-1 text-xs text-muted-foreground">Single posting row</p>
    </div>
  );
}
