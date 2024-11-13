import { cn } from '@/lib/utils';

export interface ControlsListProps {
  className?: string;
}

export function ControlsList({ className }: ControlsListProps) {
  return (
    <div className={cn('rounded-lg border bg-card p-4', className)}>
      <h3 className="text-sm font-semibold">ControlsList</h3>
      <p className="mt-1 text-xs text-muted-foreground">Controls list</p>
    </div>
  );
}

// touch 01898
