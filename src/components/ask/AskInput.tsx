import { cn } from '@/lib/utils';

export interface AskInputProps {
  className?: string;
}

export function AskInput({ className }: AskInputProps) {
  return (
    <div className={cn('rounded-lg border bg-card p-4', className)}>
      <h3 className="text-sm font-semibold">AskInput</h3>
      <p className="mt-1 text-xs text-muted-foreground">Top of-thread input</p>
    </div>
  );
}

// touch 00063
