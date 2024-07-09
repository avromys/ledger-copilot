import { cn } from '@/lib/utils';

export interface JournalEntryDrawerProps {
  className?: string;
}

export function JournalEntryDrawer({ className }: JournalEntryDrawerProps) {
  return (
    <div className={cn('rounded-lg border bg-card p-4', className)}>
      <h3 className="text-sm font-semibold">JournalEntryDrawer</h3>
      <p className="mt-1 text-xs text-muted-foreground">Drill-down drawer</p>
    </div>
  );
}
