// src/component/Categories/utils/categoryCalculations.ts
import useProfileStore from '../../../store/useProfileStore';
import Currency from '../../Profile/utils/Currency';

export function getCurrencySymbol(): string {
  try {
    return Currency.getCurrencySymbol(useProfileStore.getState().account?.currency);
  } catch {
    return '$';
  }
}

export function formatCurrency(val: number): string {
  return Currency.formatCurrency(
    Math.abs(val),
    useProfileStore.getState().account?.currency
  );
}

export function formatDateYYYYMMDD(raw?: string): string {
  if (!raw) return new Date().toISOString().slice(0, 10);
  const trimmed = raw.trim();
  if (/^\d{4}-\d{2}-\d{2}$/.test(trimmed)) return trimmed;

  const hasYear = /\b\d{4}\b/.test(trimmed);
  const parsed = new Date(
    hasYear ? trimmed : `${trimmed} ${new Date().getFullYear()}`
  );
  if (Number.isNaN(parsed.getTime())) return trimmed;

  const y = parsed.getFullYear();
  const m = String(parsed.getMonth() + 1).padStart(2, '0');
  const d = String(parsed.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function calcProgressPercent(spent: number, budget?: number): number {
  if (!budget || budget <= 0) return 0;
  if (!spent || spent <= 0) return 0;
  return Math.round((spent / budget) * 100);
}

export function calcRemaining(spent: number, budget?: number): number {
  if (!budget || budget <= 0) return 0;
  return Math.max(0, budget - spent);
}

export function calcOverspent(spent: number, budget?: number): number {
  if (!budget || budget <= 0) return 0;
  return Math.max(0, spent - budget);
}

export function isOverBudget(spent: number, budget?: number): boolean {
  if (!budget || budget <= 0) return false;
  return spent > budget;
}

export function isBudgetFullyUsed(spent: number, budget?: number): boolean {
  if (!budget || budget <= 0) return false;
  return spent === budget;
}
