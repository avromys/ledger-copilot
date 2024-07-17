export async function agePayables(_: { organizationId: string; asOf?: string }) {
  return { '0-30': 0, '31-60': 0, '61-90': 0, '90+': 0 };
}

// touch 00037
