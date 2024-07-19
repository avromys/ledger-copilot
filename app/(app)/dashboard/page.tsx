import { PageHeader } from '@/components/layout/PageHeader';

export default function DashboardPage() {
  return (
    <div className="space-y-6">
      <PageHeader title="Dashboard" />
      <div className="rounded-lg border bg-card p-6">
        <p className="text-sm text-muted-foreground">Wire data via Server Components or React Query hooks.</p>
      </div>
    </div>
  );
}

// touch 00085
