const PATTERNS: Array<{ name: string; re: RegExp; replace: string }> = [
  { name: 'email', re: /[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}/g, replace: '[REDACTED_EMAIL]' },
  { name: 'phone', re: /(?:\+?\d{1,2}[\s.-]?)?(?:\(?\d{3}\)?[\s.-]?)?\d{3}[\s.-]?\d{4}/g, replace: '[REDACTED_PHONE]' },
  { name: 'ssn', re: /\b\d{3}-\d{2}-\d{4}\b/g, replace: '[REDACTED_SSN]' },
  { name: 'card', re: /\b(?:\d[ -]*?){13,19}\b/g, replace: '[REDACTED_CARD]' },
  { name: 'iban', re: /\b[A-Z]{2}\d{2}[A-Z0-9]{11,30}\b/g, replace: '[REDACTED_IBAN]' },
];

export interface RedactionReport {
  redacted: string;
  matches: Record<string, number>;
}

/**
 * Redact common PII patterns in free-form text. Used before logging Claude
 * prompts / completions and before persisting messages to the audit log.
 */
export function redact(text: string): RedactionReport {
  const matches: Record<string, number> = {};
  let out = text;
  for (const { name, re, replace } of PATTERNS) {
    out = out.replace(re, () => {
      matches[name] = (matches[name] ?? 0) + 1;
      return replace;
    });
  }
  return { redacted: out, matches };
}
