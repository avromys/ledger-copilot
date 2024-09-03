import { cn } from '@/lib/utils';

export interface Soc2CoverageProps {
  className?: string;
}

export function Soc2Coverage({ className }: Soc2CoverageProps) {
  return (
    <div className={cn('rounded-lg border bg-card p-4', className)}>
      <h3 className="text-sm font-semibold">Soc2Coverage</h3>
      <p className="mt-1 text-xs text-muted-foreground">Coverage doughnut</p>
    </div>
  );
}

// touch 00779
