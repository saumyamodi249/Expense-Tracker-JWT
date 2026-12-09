import type { Category, TransactionItem } from '../../../types/categorytypes';
import type { MonthlyCashFlowPoint } from '../../../types/dashboardtypes';

const MONTH_LABELS = [
  'Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun',
  'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec',
] as const;

export function buildMonthlyCashFlow(
  transactions: TransactionItem[],
  totalBudget: number,
  categories: Category[]
): MonthlyCashFlowPoint[] {
  const currentMonth = new Date().getMonth();
  const activeIds = new Set(categories.map((c) => c.id));
  const monthlyExpenses = new Array<number>(12).fill(0);

  for (const tx of transactions) {
    if (!activeIds.has(tx.categoryId)) continue;

    const parsed = new Date(tx.date);
    const monthIndex = Number.isNaN(parsed.getTime())
      ? currentMonth
      : parsed.getMonth();
    monthlyExpenses[monthIndex] += Number(tx.amount) || 0;
  }

  return MONTH_LABELS.map((month, index) => {
    const expense = monthlyExpenses[index];
    return {
      month,
      income: totalBudget,
      expense,
      savings: totalBudget - expense,
    };
  });
}
