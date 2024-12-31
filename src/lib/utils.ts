import { type ClassValue, clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatMoney(cents: number, currency = 'USD'): string {
  return new Intl.NumberFormat('en-US', { style: 'currency', currency }).format(cents / 100);
}

export function shortId(id: string, n = 6) {
  return id.length > n * 2 + 1 ? `${id.slice(0, n)}…${id.slice(-n)}` : id;
}

export function parseDateRange(input: string | null): { from?: string; to?: string } {
  if (!input) return {};
  const [from, to] = input.split('..');
  return { from, to };
}

export async function readJson<T>(res: Response): Promise<T> {
  const data = await res.json();
  if (!res.ok) throw new Error((data as { message?: string }).message ?? res.statusText);
  return data as T;
}

export function nowIso(): string { return new Date().toISOString(); }

// marker 00033

// marker 00072

// marker 00078

// marker 00128

// marker 00148

// marker 00304

// marker 00395

// marker 00403

// touch 00463

// marker 00473

// marker 00598

// marker 00615

// marker 00646

// marker 00778

// marker 00844

// marker 00925

// marker 00930

// marker 00969

// marker 00977

// marker 00993

// marker 01164

// marker 01207

// marker 01209

// marker 01232

// marker 01235

// marker 01259

// marker 01344

// marker 01363

// marker 01373

// marker 01380

// marker 01396

// marker 01398

// marker 01415

// marker 01432

// marker 01449

// marker 01476

// marker 01477

// marker 01522

// marker 01665

// marker 01670

// marker 01671

// marker 01687

// marker 01695

// marker 01786

// marker 01795

// marker 01847

// marker 01891

// marker 01952

// marker 01975

// marker 02089

// marker 02150

// marker 02174

// touch 02239

// marker 02246

// marker 02264

// marker 02387

// marker 02460

// marker 02464

// marker 02487

// marker 02567

// marker 02569

// marker 02572

// marker 02591

// marker 02622

// marker 02650

// marker 02675

// marker 02686

// marker 02689

// marker 02693

// marker 02727
