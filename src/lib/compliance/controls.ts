export type ControlCategory =
  | 'security' | 'availability' | 'processing_integrity' | 'confidentiality' | 'privacy';

export interface ControlSpec {
  id: string;
  category: ControlCategory;
  description: string;
  evidence: Array<{ kind: string; collector: string }>;
}

/**
 * A subset of SOC 2 Trust Services Criteria the platform automates evidence
 * collection for. Each control declares which evidence artifacts the
 * `export_evidence` Claude tool can collect, and which collector script is
 * responsible for producing them.
 */
export const CONTROLS: ControlSpec[] = [
  {
    id: 'CC6.1',
    category: 'security',
    description: 'Logical access security — restrict access to authorised users only.',
    evidence: [
      { kind: 'query_result', collector: 'controls/cc61-membership-roles.ts' },
      { kind: 'screenshot', collector: 'controls/cc61-okta-sso.ts' },
    ],
  },
  {
    id: 'CC6.6',
    category: 'security',
    description: 'Encrypt sensitive data in transit and at rest.',
    evidence: [
      { kind: 'config_snapshot', collector: 'controls/cc66-tls-versions.ts' },
      { kind: 'query_result', collector: 'controls/cc66-pii-encrypted-rows.ts' },
    ],
  },
  {
    id: 'CC7.2',
    category: 'security',
    description: 'Monitor system components for anomalies (audit log integrity).',
    evidence: [
      { kind: 'audit_chain_proof', collector: 'controls/cc72-audit-hmac-chain.ts' },
    ],
  },
  {
    id: 'A1.2',
    category: 'availability',
    description: 'Backup and recovery procedures.',
    evidence: [{ kind: 'config_snapshot', collector: 'controls/a12-backup-policy.ts' }],
  },
  {
    id: 'PI1.4',
    category: 'processing_integrity',
    description: 'Inputs are complete, accurate and authorised.',
    evidence: [{ kind: 'query_result', collector: 'controls/pi14-unbalanced-entries.ts' }],
  },
  {
    id: 'C1.1',
    category: 'confidentiality',
    description: 'Customers can request export and erasure of their PII.',
    evidence: [{ kind: 'query_result', collector: 'controls/c11-dsr-requests.ts' }],
  },
];
