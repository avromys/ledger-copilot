import { PageHeader } from '@/components/layout/PageHeader';

export default function LedgerEntryPage() {
  return (
    <div className="space-y-6">
      <PageHeader title="Entry detail" />
      <div className="rounded-lg border bg-card p-6">
        <p className="text-sm text-muted-foreground">Wire data via Server Components or React Query hooks.</p>
      </div>
    </div>
  );
}
