import { cn } from '@/lib/utils';

export interface JournalEntryFormProps {
  className?: string;
}

export function JournalEntryForm({ className }: JournalEntryFormProps) {
  return (
    <div className={cn('rounded-lg border bg-card p-4', className)}>
      <h3 className="text-sm font-semibold">JournalEntryForm</h3>
      <p className="mt-1 text-xs text-muted-foreground">Create entry form</p>
    </div>
  );
}

// touch 00082
