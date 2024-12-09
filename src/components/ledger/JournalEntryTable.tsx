import { cn } from '@/lib/utils';

export interface JournalEntryTableProps {
  className?: string;
}

export function JournalEntryTable({ className }: JournalEntryTableProps) {
  return (
    <div className={cn('rounded-lg border bg-card p-4', className)}>
      <h3 className="text-sm font-semibold">JournalEntryTable</h3>
      <p className="mt-1 text-xs text-muted-foreground">Entries table</p>
    </div>
  );
}

// touch 01574

// touch 02333
