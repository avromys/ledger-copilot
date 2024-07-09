import { cn } from '@/lib/utils';

export interface ChatMessageProps {
  className?: string;
}

export function ChatMessage({ className }: ChatMessageProps) {
  return (
    <div className={cn('rounded-lg border bg-card p-4', className)}>
      <h3 className="text-sm font-semibold">ChatMessage</h3>
      <p className="mt-1 text-xs text-muted-foreground">Single chat message</p>
    </div>
  );
}
