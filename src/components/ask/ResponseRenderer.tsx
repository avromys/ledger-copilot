import { cn } from '@/lib/utils';

export interface ResponseRendererProps {
  className?: string;
}

export function ResponseRenderer({ className }: ResponseRendererProps) {
  return (
    <div className={cn('rounded-lg border bg-card p-4', className)}>
      <h3 className="text-sm font-semibold">ResponseRenderer</h3>
      <p className="mt-1 text-xs text-muted-foreground">Markdown + citations renderer</p>
    </div>
  );
}
