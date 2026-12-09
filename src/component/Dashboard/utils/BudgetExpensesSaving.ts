import type { Category } from '../../../types/categorytypes';
import type { DashboardTotals, StateCardItem } from '../../../types/dashboardtypes';

const toAmount = (value: unknown): number => Number(value) || 0;

export function calculateCategoryDashboardTotals(
  categories: Category[]
): DashboardTotals {
  let totalBudget = 0;
  let totalExpenses = 0;

  for (const cat of categories) {
    totalBudget += toAmount(cat.budget);
    totalExpenses += toAmount(cat.spent);
  }

  const savings = totalBudget - totalExpenses;
  const toPercent = (val: number) =>
    totalBudget > 0 ? Number(((val / totalBudget) * 100).toFixed(1)) : 0;

  const spentPercent = toPercent(totalExpenses);

  return {
    totalBudget,
    totalExpenses,
    savings,
    budgetChangePercent: 0,
    expensesChangePercent: spentPercent > 0 ? -spentPercent : 0,
    savingsChangePercent: toPercent(savings),
  };
}

export function buildStateCards(totals: DashboardTotals): StateCardItem[] {
  return [
    {
      id: 'budget',
      title: 'Total Budget',
      value: totals.totalBudget,
      subtitle: 'Monthly allocated limit',
    },
    {
      id: 'expenses',
      title: 'Total Expenses',
      value: totals.totalExpenses,
      trend: totals.expensesChangePercent,
      subtitle: 'Spent across all categories',
    },
    {
      id: 'savings',
      title: 'Net Savings',
      value: totals.savings,
      trend: totals.savingsChangePercent,
      subtitle: 'Remaining available balance',
    },
  ];
}
