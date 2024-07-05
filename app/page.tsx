import Link from 'next/link';

export default function HomePage() {
  return (
    <main className="mx-auto flex min-h-screen max-w-3xl flex-col justify-center gap-6 p-8">
      <p className="text-sm font-medium uppercase tracking-widest text-muted-foreground">
        ledger-copilot
      </p>
      <h1 className="text-4xl font-semibold tracking-tight">
        Trustworthy AI for your ledger.
      </h1>
      <p className="text-lg text-muted-foreground">
        Run Claude over your books with auditable tool use, structured outputs and
        a RAG retriever that always cites its sources. SOC 2 and PII guardrails
        included.
      </p>
      <div className="flex gap-3">
        <Link
          href="/login"
          className="rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground hover:opacity-90"
        >
          Sign in
        </Link>
        <Link
          href="/signup"
          className="rounded-md border border-border px-4 py-2 text-sm font-medium hover:bg-accent"
        >
          Create account
        </Link>
      </div>
    </main>
  );
}
