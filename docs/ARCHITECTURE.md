# Architecture

```
+---------------------+        +-------------------+
| Next.js (App Router)|  --->  | Postgres (Supabase)
| Server components   |        | + pgvector + RLS  |
+----------+----------+        +---------+---------+
           |                             |
           v                             v
+---------------------+        +---------------------+
| Claude API          |        | Audit log (chained)  |
| - tool use          |        +---------------------+
| - structured output |
| - streaming         |
+---------------------+

```

All mutations write a row to `audit_log` with a chained HMAC. PII is sealed via
KMS envelope encryption in the application layer (see `src/lib/encryption`).
