import { cn } from '@/lib/utils';

export interface ChatToolCallProps {
  className?: string;
}

export function ChatToolCall({ className }: ChatToolCallProps) {
  return (
    <div className={cn('rounded-lg border bg-card p-4', className)}>
      <h3 className="text-sm font-semibold">ChatToolCall</h3>
      <p className="mt-1 text-xs text-muted-foreground">Inline tool-use card</p>
    </div>
  );
}

// touch 00870
