import { z } from 'zod';

const schema = z.object({
  NODE_ENV: z.enum(['development', 'test', 'production']).default('development'),
  APP_NAME: z.string().default('ledger-copilot'),
  NEXT_PUBLIC_APP_URL: z.string().url().default('http://localhost:3000'),

  NEXT_PUBLIC_SUPABASE_URL: z.string().url(),
  NEXT_PUBLIC_SUPABASE_ANON_KEY: z.string(),
  SUPABASE_SERVICE_ROLE_KEY: z.string().optional(),
  SUPABASE_JWT_SECRET: z.string().optional(),
  DATABASE_URL: z.string().optional(),

  ANTHROPIC_API_KEY: z.string(),
  ANTHROPIC_MODEL: z.string().default('claude-3-5-sonnet-20241022'),
  ANTHROPIC_HAIKU_MODEL: z.string().default('claude-3-5-haiku-20241022'),

  OPENAI_API_KEY: z.string(),
  EMBEDDING_MODEL: z.string().default('text-embedding-3-large'),
  EMBEDDING_DIM: z.coerce.number().default(3072),

  PII_KMS_KEY_ID: z.string().default('alias/ledger-pii'),
  PII_REGION: z.string().default('us-east-1'),
  PII_LOCAL_MASTER_KEY: z.string().optional(),

  AUDIT_HMAC_SECRET: z.string().optional(),
  AUDIT_RETENTION_DAYS: z.coerce.number().default(2555),

  ENABLE_PII_REDACTION: z.coerce.boolean().default(true),
  ENABLE_AUDIT_HMAC: z.coerce.boolean().default(true),
});

export const env = schema.parse(process.env);
export type Env = z.infer<typeof schema>;

// marker 00007

// marker 00062

// marker 00074

// touch 00088

// marker 00127

// marker 00129

// marker 00144

// marker 00178

// marker 00201

// marker 00233

// marker 00320

// marker 00336

// marker 00361

// marker 00377

// marker 00435

// marker 00543

// marker 00594

// marker 00609

// marker 00631

// marker 00635

// marker 00662

// marker 00689

// marker 00734

// marker 00745

// marker 00754

// marker 00808

// marker 00818

// marker 00853

// marker 01006

// marker 01012

// marker 01068

// marker 01109

// marker 01126

// marker 01230

// marker 01238

// marker 01297

// marker 01299

// marker 01410

// marker 01422

// marker 01450

// marker 01451

// marker 01492

// marker 01497

// marker 01506

// marker 01553

// marker 01586

// marker 01589

// marker 01611

// marker 01657

// marker 01686

// marker 01720

// marker 01727

// marker 01771

// marker 01817

// marker 01874

// marker 02015

// marker 02025

// marker 02037

// marker 02044

// marker 02076

// marker 02092

// marker 02175

// marker 02212

// marker 02243

// marker 02266

// marker 02309

// marker 02399

// marker 02411

// marker 02471

// marker 02477

// marker 02480

// marker 02492

// marker 02513

// marker 02521

// marker 02533

// marker 02537

// marker 02543

// marker 02546

// marker 02558

// marker 02658

// marker 02694

// marker 02740
