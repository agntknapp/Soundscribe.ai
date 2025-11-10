// ASSISTANT_CHANGE_2025-11-07: small helper added by assistant; removable.
// parsePriceString: parse a formatted price string into integer cents (safe fallback).
// Tag: ASSISTANT_CHANGE_2025-11-07
export function parsePriceString(str: string | null | undefined): number | null {
  if (!str) return null;
  // Remove currency symbols, commas, spaces; parse as float, return cents as integer
  const cleaned = String(str).replace(/[^0-9.]/g, '');
  const num = Number(cleaned);
  return Number.isNaN(num) ? null : Math.round(num * 100);
}

export function formatCentsToCurrency(cents: number | null | undefined, currency = 'USD', locale = 'en-US'): string {
  if (cents == null) return '';
  return new Intl.NumberFormat(locale, {
    style: 'currency',
    currency,
    minimumFractionDigits: 2,
  }).format(cents / 100);
}
