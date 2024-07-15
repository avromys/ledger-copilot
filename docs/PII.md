# PII handling

Two principles:

1. **Encrypted at rest, never logged in the clear.** Email, phone, and similar
   columns end in `_enc` (bytea) and `_hash` (bytea for searchable HMAC).
2. **Decryption is audited.** Every call to `decryptCustomerFields` writes an
   audit row capturing actor, reason, fields and request id.

The `request_pii` Claude tool is marked `requiresHumanApproval`, meaning the
chat handler refuses to invoke it without an explicit approval token from the
front-end in the same turn.
