# Deployment

- Vercel for the Next.js app.
- Supabase (hosted) for Postgres + Auth + Storage.
- AWS KMS for production PII keys (env: `PII_KMS_KEY_ID`).
- A weekly cron in `vercel.json` exports audit log + collects SOC 2 evidence.
