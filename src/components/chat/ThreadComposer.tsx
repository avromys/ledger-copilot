import { cn } from '@/lib/utils';

export interface ThreadComposerProps {
  className?: string;
}

export function ThreadComposer({ className }: ThreadComposerProps) {
  return (
    <div className={cn('rounded-lg border bg-card p-4', className)}>
      <h3 className="text-sm font-semibold">ThreadComposer</h3>
      <p className="mt-1 text-xs text-muted-foreground">Bottom composer</p>
    </div>
  );
}

// touch 00821

// touch 00888
