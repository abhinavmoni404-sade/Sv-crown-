import type { TransactionType } from '../types/property';

/**
 * Formats INR values cleanly for Indian real estate conventions (Lakhs / Crores for Buy, monthly INR for Rent).
 */
export function formatPropertyPrice(price: number, transactionType: TransactionType): string {
  if (transactionType === 'Rent') {
    return `₹${price.toLocaleString('en-IN')} / mo`;
  }

  if (price >= 10000000) {
    const crores = price / 10000000;
    const formatted = crores % 1 === 0 ? crores.toFixed(0) : crores.toFixed(2).replace(/\.?0+$/, '');
    return `₹${formatted} Cr`;
  }

  if (price >= 100000) {
    const lakhs = price / 100000;
    const formatted = lakhs % 1 === 0 ? lakhs.toFixed(0) : lakhs.toFixed(2).replace(/\.?0+$/, '');
    return `₹${formatted} Lakh`;
  }

  return `₹${price.toLocaleString('en-IN')}`;
}

export function formatArea(areaSqFt: number): string {
  return `${areaSqFt.toLocaleString('en-IN')} sq. ft.`;
}

/** Basic sanitization of plain-text inputs prior to assembling outbound messages. */
export function sanitizeText(value: string): string {
  return value.replace(/[<>]/g, '').trim();
}
