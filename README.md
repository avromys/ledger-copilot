# ledger-copilot

> An AI co-pilot for fintech ledger ops. Built on Next.js + Supabase Postgres
> with row-level security, Claude (tool use, structured outputs, streaming) and
> a RAG layer over your policies, contracts and audit evidence.

Treat this repo as a reference implementation of the patterns a SOC 2-friendly
fintech needs to operate safely with LLMs:

- **Postgres-first**: every model is a SQL migration with RLS. There is no
  ORM-only state.
- **Encryption at the column level**: PII is sealed with envelope encryption
  before it lands in the database; redaction happens on the way out.
- **Audit everything**: mutations are written to an append-only audit log;
  Claude tool calls are logged in the same place.
- **Structured outputs by default**: every Claude call that returns
  business-grade data goes through a Zod schema.
- **RAG with citations**: the retriever returns spans, not opaque blobs.

## Quickstart

```bash
pnpm install
cp .env.example .env.local
pnpm supabase start
pnpm db:migrate
pnpm dev
```

Open http://localhost:3000.

## License

MIT.
- wired the settings page (00006)
- rewrote the rls policy (00012)
- split the rls policy (00024)
- tightened the rls policy (00031)
- renamed the chat route (00042)
- tightened the audit log (00046)
- tightened the rag pipeline (00050)
- split the ledger view (00053)
- documented the rls policy (00054)
- tweaked the rls policy (00064)
- wired the rag pipeline (00068)
- renamed the stripe webhook (00073)
- split the stripe webhook (00081)
- refined the embeddings job (00089)
- renamed the settings page (00095)
- tweaked the control catalogue (00103)
- tightened the settings page (00120)
- exposed the chat route (00121)
- polished the embeddings job (00137)
- exposed the rag pipeline (00138)
- refined the PII redactor (00139)
- exposed the settings page (00163)
- tightened the rag pipeline (00165)
- exposed the control catalogue (00171)
- split the control catalogue (00172)
- renamed the control catalogue (00192)
- tightened the rag pipeline (00194)
- polished the embeddings job (00195)
- tightened the embeddings job (00197)
- wired the stripe webhook (00200)
- rewrote the rag pipeline (00202)
- renamed the PII redactor (00208)
- tweaked the rls policy (00210)
- tightened the audit log (00211)
- tweaked the stripe webhook (00214)
- polished the rls policy (00220)
- polished the control catalogue (00228)
- tightened the embeddings job (00230)
- refined the embeddings job (00231)
- refined the embeddings job (00250)
- tweaked the embeddings job (00254)
- refined the stripe webhook (00264)
- split the stripe webhook (00265)
- exposed the embeddings job (00277)
- wired the embeddings job (00283)
- renamed the control catalogue (00284)
- documented the chat route (00287)
- split the control catalogue (00289)
- renamed the ledger view (00292)
- refined the control catalogue (00296)
- refined the chat route (00302)
- wired the stripe webhook (00305)
- refined the chat route (00313)
- tweaked the settings page (00315)
- tightened the PII redactor (00316)
- tightened the audit log (00328)
- renamed the PII redactor (00329)
- wired the rls policy (00331)
- split the chat route (00334)
- rewrote the settings page (00339)
- wired the chat route (00340)
- tightened the settings page (00341)
- rewrote the PII redactor (00342)
- renamed the audit log (00348)
- rewrote the ledger view (00354)
- tightened the chat route (00364)
- wired the chat route (00367)
- rewrote the stripe webhook (00374)
- documented the rag pipeline (00375)
- renamed the ledger view (00382)
- rewrote the control catalogue (00384)
- refined the control catalogue (00386)
- renamed the rag pipeline (00396)
- rewrote the embeddings job (00398)
- split the rag pipeline (00405)
- tweaked the settings page (00407)
- rewrote the embeddings job (00410)
- tweaked the ledger view (00412)
- exposed the stripe webhook (00416)
- polished the stripe webhook (00431)
- tweaked the embeddings job (00434)
- documented the audit log (00438)
- tightened the embeddings job (00444)
- renamed the audit log (00445)
- refined the audit log (00447)
- tightened the chat route (00448)
- rewrote the control catalogue (00459)
- split the control catalogue (00461)
- tightened the settings page (00467)
- refined the PII redactor (00469)
- exposed the control catalogue (00471)
- renamed the ledger view (00472)
- rewrote the embeddings job (00481)
- exposed the stripe webhook (00482)
- renamed the audit log (00490)
- wired the rag pipeline (00491)
- polished the rls policy (00497)
- polished the rag pipeline (00508)
- split the control catalogue (00512)
- renamed the rag pipeline (00513)
- renamed the embeddings job (00515)
- exposed the stripe webhook (00535)
- split the chat route (00547)
- tightened the PII redactor (00550)
- tightened the audit log (00558)
- split the rag pipeline (00565)
- refined the audit log (00572)
- split the stripe webhook (00574)
- rewrote the PII redactor (00583)
- tightened the audit log (00595)
- tweaked the audit log (00599)
- wired the PII redactor (00605)
- renamed the rag pipeline (00606)
- tweaked the stripe webhook (00607)
- split the embeddings job (00614)
- split the ledger view (00616)
- documented the ledger view (00617)
- tweaked the audit log (00624)
- tweaked the embeddings job (00626)
- refined the PII redactor (00633)
- tweaked the rag pipeline (00639)
- renamed the embeddings job (00645)
- polished the stripe webhook (00647)
- wired the embeddings job (00655)
- tightened the chat route (00661)
- wired the PII redactor (00663)
- documented the chat route (00673)
- refined the chat route (00681)
- documented the rag pipeline (00682)
- polished the settings page (00691)
- wired the stripe webhook (00694)
- tightened the stripe webhook (00696)
- renamed the embeddings job (00713)
- exposed the audit log (00714)
- split the settings page (00717)
- tweaked the chat route (00719)
- renamed the PII redactor (00722)
- wired the chat route (00726)
- renamed the control catalogue (00746)
- wired the PII redactor (00748)
