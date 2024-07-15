# SOC 2

We track the controls we automate evidence collection for in
`src/lib/compliance/controls.ts`. Evidence is collected on a weekly cron and
on-demand via the `export_evidence` Claude tool.

| Control | Description                                  | Collectors                |
|---------|----------------------------------------------|---------------------------|
| CC6.1   | Logical access                               | membership-roles, okta-sso|
| CC6.6   | Encryption in transit & at rest              | tls-versions, pii-rows    |
| CC7.2   | Audit log integrity                          | audit-hmac-chain          |
| A1.2    | Backups                                      | backup-policy             |
| PI1.4   | Input integrity                              | unbalanced-entries        |
| C1.1    | Data subject requests                        | dsr-requests              |
