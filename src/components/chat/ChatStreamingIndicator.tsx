import { cn } from '@/lib/utils';

export interface ChatStreamingIndicatorProps {
  className?: string;
}

export function ChatStreamingIndicator({ className }: ChatStreamingIndicatorProps) {
  return (
    <div className={cn('rounded-lg border bg-card p-4', className)}>
      <h3 className="text-sm font-semibold">ChatStreamingIndicator</h3>
      <p className="mt-1 text-xs text-muted-foreground">Token streaming indicator</p>
    </div>
  );
}
