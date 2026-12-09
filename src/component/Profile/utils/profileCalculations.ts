import type { AccountFormValues } from '../../../types/profiletypes';
import Currency from './Currency';

export const THEME_OPTIONS = [
  {
    id: 'light' as const,
    label: 'Light',
    previewBg: 'bg-neutral-50',
    barBg: 'bg-white border border-neutral-200',
  },
  {
    id: 'dark' as const,
    label: 'Dark',
    previewBg: 'bg-neutral-900',
    barBg: 'bg-neutral-800 border border-neutral-700',
  },
  {
    id: 'system' as const,
    label: 'System',
    previewBg: 'bg-neutral-950',
    barBg: 'bg-white/80 border border-neutral-700/40',
  },
];

export const CURRENCY_OPTIONS = [
  { value: 'USD', label: 'USD ($)' },
  { value: 'INR', label: 'INR (₹)' },
  { value: 'EUR', label: 'EUR (€)' },
  { value: 'GBP', label: 'GBP (£)' },
];

export const TIMEZONE_OPTIONS = [
  { value: 'GMT+05:30', label: 'GMT+05:30 (India Standard Time)' },
  { value: 'GMT+00:00', label: 'GMT+00:00 (UTC)' },
  { value: 'GMT-05:00', label: 'GMT-05:00 (Eastern Time)' },
  { value: 'GMT+01:00', label: 'GMT+01:00 (Central European Time)' },
  { value: 'GMT+08:00', label: 'GMT+08:00 (Singapore Time)' },
];

export function getInitials(
  firstName?: string | null,
  lastName?: string | null
): string {
  const f = firstName?.trim();
  const l = lastName?.trim();

  if (f) return f[0].toUpperCase();
  if (l) return l[0].toUpperCase();
  return 'U';
}

export async function readOrientedImageDataUrl(
  file: File,
  maxSize = 256
): Promise<string> {
  if (typeof createImageBitmap === 'function') {
    try {
      const bitmap = await createImageBitmap(file, {
        imageOrientation: 'from-image',
      });
      const scale = Math.min(1, maxSize / Math.max(bitmap.width, bitmap.height));
      const width = Math.max(1, Math.round(bitmap.width * scale));
      const height = Math.max(1, Math.round(bitmap.height * scale));
      const canvas = document.createElement('canvas');
      canvas.width = width;
      canvas.height = height;
      const ctx = canvas.getContext('2d');
      if (ctx) {
        ctx.drawImage(bitmap, 0, 0, width, height);
        bitmap.close();
        return canvas.toDataURL('image/jpeg', 0.9);
      }
      bitmap.close();
    } catch {
      // Fall back to FileReader if createImageBitmap fails.
    }
  }

  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () =>
      typeof reader.result === 'string'
        ? resolve(reader.result)
        : reject(new Error('Failed to read image'));
    reader.onerror = () => reject(new Error('Failed to read image'));
    reader.readAsDataURL(file);
  });
}

export function formatNameCase(value: string): string {
  if (!value) return '';
  return value
    .split(' ')
    .map((part) =>
      part ? part.charAt(0).toUpperCase() + part.slice(1).toLowerCase() : ''
    )
    .join(' ');
}

const EMAIL_REGEX =
  /^[a-zA-Z0-9!#$%&'*+/=?^_`{|}~-]+(?:\.[a-zA-Z0-9!#$%&'*+/=?^_`{|}~-]+)*@(?:[a-zA-Z0-9](?:[a-zA-Z0-9-]*[a-zA-Z0-9])?\.)+[a-zA-Z]{2,}$/;

export function isValidEmail(email: string): boolean {
  return EMAIL_REGEX.test(email.trim());
}

export function calcProfileCompleteness(
  values: Pick<
    AccountFormValues,
    'firstName' | 'lastName' | 'email' | 'age' | 'dateOfBirth'
  >
) {
  const items = [
    { label: 'First name', done: Boolean(values.firstName.trim()) },
    { label: 'Last name', done: Boolean(values.lastName.trim()) },
    { label: 'Email address', done: isValidEmail(values.email) },
    { label: 'Age', done: Boolean(values.age) },
    { label: 'Date of birth', done: Boolean(values.dateOfBirth) },
  ];

  const percent = items.filter((i) => i.done).length * 20;
  const next = items.find((i) => !i.done);
  const statusText = next
    ? `Next: add your ${next.label.toLowerCase()}.`
    : 'Your profile is complete.';

  return { items, percent, next, statusText };
}

function parseCurrencyAmount(formatted: string): number {
  return Number(formatted.replace(/[^0-9.-]+/g, '')) || 0;
}

export function formatBudgetPreview(
  formattedBudget: string,
  formattedSpent: string,
  remaining: number,
  overspent: number,
  isOver: boolean,
  isFullyUsed: boolean,
  currency: string
) {
  const liveBudget = Currency.formatCurrency(
    parseCurrencyAmount(formattedBudget),
    currency
  );
  const liveSpent = Currency.formatCurrency(
    parseCurrencyAmount(formattedSpent),
    currency
  );
  const liveRemaining = Currency.formatCurrency(remaining, currency);
  const liveOverspent = Currency.formatCurrency(overspent, currency);

  let statusText = `${liveRemaining} left`;
  if (isOver) {
    statusText = `Over budget (+${liveOverspent})`;
  } else if (isFullyUsed) {
    statusText = 'Budget fully used';
  }

  return { liveBudget, liveSpent, statusText };
}
