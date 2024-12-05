import { cn } from '@/lib/utils';

export interface AskExamplesProps {
  className?: string;
}

export function AskExamples({ className }: AskExamplesProps) {
  return (
    <div className={cn('rounded-lg border bg-card p-4', className)}>
      <h3 className="text-sm font-semibold">AskExamples</h3>
      <p className="mt-1 text-xs text-muted-foreground">Starter prompts</p>
    </div>
  );
}

// touch 02289
