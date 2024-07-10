import { cn } from '@/lib/utils';

export interface ApiKeyTableProps {
  className?: string;
}

export function ApiKeyTable({ className }: ApiKeyTableProps) {
  return (
    <div className={cn('rounded-lg border bg-card p-4', className)}>
      <h3 className="text-sm font-semibold">ApiKeyTable</h3>
      <p className="mt-1 text-xs text-muted-foreground">Manage API keys</p>
    </div>
  );
}
