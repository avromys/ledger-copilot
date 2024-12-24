# Security

- TLS only; HSTS preload header set at the framework level.
- All writes go through Supabase with RLS enabled.
- PII columns are sealed using AES-256-GCM under a KMS-issued data key.
- Audit log rows carry a chained HMAC; integrity is verified by the
  CC7.2 collector.
- Claude prompts and completions are redacted of common PII patterns before
  being persisted.

<!-- touch 02584 -->
