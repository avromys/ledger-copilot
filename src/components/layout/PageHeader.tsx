import { cn } from '@/lib/utils';

export interface PageHeaderProps {
  className?: string;
}

export function PageHeader({ className }: PageHeaderProps) {
  return (
    <div className={cn('rounded-lg border bg-card p-4', className)}>
      <h3 className="text-sm font-semibold">PageHeader</h3>
      <p className="mt-1 text-xs text-muted-foreground">Standard page heading</p>
    </div>
  );
}
