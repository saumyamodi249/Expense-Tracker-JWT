import type {
  CurrencyRatesMap,
  SupportedCurrency,
} from '../../../types/profiletypes';

// Reference exchange rates relative to INR (1 INR = 1).
const RATES_IN_INR: CurrencyRatesMap = {
  INR: 1,
  USD: 92.9318,
  EUR: 100.9348,
  GBP: 120.9579,
};

const CURRENCY_CODE_MAP: Record<string, SupportedCurrency> = {
  USD: 'USD',
  INR: 'INR',
  EUR: 'EUR',
  GBP: 'GBP',
  'USD ($)': 'USD',
  'INR (₹)': 'INR',
  'EUR (€)': 'EUR',
  'GBP (£)': 'GBP',
};

const CURRENCY_SYMBOL_MAP: Record<SupportedCurrency, string> = {
  USD: '$',
  INR: '₹',
  EUR: '€',
  GBP: '£',
};

export function normalizeCurrencyCode(code?: string | null): SupportedCurrency {
  const key = (code || '').trim();
  if (CURRENCY_CODE_MAP[key]) return CURRENCY_CODE_MAP[key];
  const upper = key.toUpperCase();
  if (upper.includes('INR') || key.includes('₹')) return 'INR';
  if (upper.includes('EUR') || key.includes('€')) return 'EUR';
  if (upper.includes('GBP') || key.includes('£')) return 'GBP';
  return 'USD';
}

export function getCurrencySymbol(code?: string | null): string {
  return CURRENCY_SYMBOL_MAP[normalizeCurrencyCode(code)];
}

/**
 * Converts an amount from `fromCurrency` to `toCurrency` via INR as base currency.
 *   1. amountInInr = amount * ratesInInr[fromCurrency]
 *   2. converted   = amountInInr / ratesInInr[toCurrency]
 */
export function convertCurrency(
  amount: number,
  fromCurrency: string,
  toCurrency: string,
  ratesInInr: CurrencyRatesMap = RATES_IN_INR
): number {
  const from = normalizeCurrencyCode(fromCurrency);
  const to = normalizeCurrencyCode(toCurrency);
  if (from === to || !Number.isFinite(amount)) return amount;

  const amountInInr = amount * ratesInInr[from];
  const converted = amountInInr / ratesInInr[to];
  return Math.round(converted * 100) / 100;
}

export function formatCurrency(
  amount: number,
  currencyCode = 'USD'
): string {
  const currency = normalizeCurrencyCode(currencyCode);
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency,
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(amount);
}

export const Currency = {
  normalizeCurrencyCode,
  getCurrencySymbol,
  convertCurrency,
  formatCurrency,
};

export default Currency;
