import { cn } from '@/lib/utils';

export interface DocumentSearchBoxProps {
  className?: string;
}

export function DocumentSearchBox({ className }: DocumentSearchBoxProps) {
  return (
    <div className={cn('rounded-lg border bg-card p-4', className)}>
      <h3 className="text-sm font-semibold">DocumentSearchBox</h3>
      <p className="mt-1 text-xs text-muted-foreground">Hybrid search box</p>
    </div>
  );
}

// touch 01229

// touch 01822
