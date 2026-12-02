import { format, parseISO } from 'date-fns';
import type { EarningsRangeKey } from '@/api/types';

const inrFormatter = new Intl.NumberFormat('en-IN', {
  style: 'currency',
  currency: 'INR',
  maximumFractionDigits: 0,
});

export function formatCurrency(amount: number): string {
  return inrFormatter.format(amount);
}

export function formatCompactCurrency(amount: number): string {
  if (amount >= 100000) return `₹${(amount / 100000).toFixed(1).replace(/\.0$/, '')}L`;
  if (amount >= 1000) return `₹${(amount / 1000).toFixed(1).replace(/\.0$/, '')}k`;
  return `₹${amount}`;
}

/** Shared x-axis date formatting for RevenuePoint-keyed charts — monthly granularity for 1y, day granularity otherwise. */
export function formatRangeDate(dateStr: string, range: EarningsRangeKey): string {
  const d = parseISO(dateStr);
  return range === '1y' ? format(d, 'MMM') : format(d, 'MMM d');
}
