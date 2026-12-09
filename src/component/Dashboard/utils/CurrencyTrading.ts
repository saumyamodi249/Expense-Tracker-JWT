import useProfileStore from '../../../store/useProfileStore';
import Currency from '../../Profile/utils/Currency';

export function formatCurrency(amount: number, currency?: string): string {
  return Currency.formatCurrency(
    amount,
    currency ?? useProfileStore.getState().account?.currency
  );
}

export function formatTrendPercent(value: number): string {
  const abs = Math.abs(value).toFixed(1);
  if (value > 0) return `+${abs}%`;
  if (value < 0) return `-${abs}%`;
  return '0.0%';
}
