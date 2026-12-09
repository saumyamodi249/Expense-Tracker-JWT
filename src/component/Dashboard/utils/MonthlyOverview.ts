import type { Category, TransactionItem } from '../../../types/categorytypes';
import type { WeeklySpendingPoint } from '../../../types/dashboardtypes';

export function buildWeeklySpending(
  transactions: TransactionItem[],
  categories: Category[]
): WeeklySpendingPoint[] {
  const now = new Date();
  const currentMonth = now.getMonth();
  const activeIds = new Set(categories.map((c) => c.id));
  const totals = { W1: 0, W2: 0, W3: 0, W4: 0 };

  for (const tx of transactions) {
    if (!activeIds.has(tx.categoryId)) continue;

    const date = new Date(tx.date);
    const isValid = !Number.isNaN(date.getTime());

    if (isValid && date.getMonth() !== currentMonth) continue;

    const day = isValid ? date.getDate() : now.getDate();
    const amount = Number(tx.amount) || 0;

    if (day <= 7) totals.W1 += amount;
    else if (day <= 14) totals.W2 += amount;
    else if (day <= 21) totals.W3 += amount;
    else totals.W4 += amount;
  }

  return [
    { week: 'W1', amount: totals.W1 },
    { week: 'W2', amount: totals.W2 },
    { week: 'W3', amount: totals.W3 },
    { week: 'W4', amount: totals.W4 },
  ];
}
