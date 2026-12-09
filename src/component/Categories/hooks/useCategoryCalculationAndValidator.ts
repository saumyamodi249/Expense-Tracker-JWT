import { useCategoryStore } from '../../../store/useCategoryStore';
import useProfileStore from '../../../store/useProfileStore';
import type { Category } from '../../../types/categorytypes';
import {
  calcProgressPercent,
  calcRemaining,
  calcOverspent,
  isOverBudget,
  isBudgetFullyUsed,
  formatCurrency,
} from '../utils/categoryCalculations';

export function useCategoryStats(category?: Category) {
  useProfileStore((state) => state.account.currency);

  if (!category) {
    return {
      progressPercent: 0,
      remaining: 0,
      overspent: 0,
      isOver: false,
      isFullyUsed: false,
      statusText: '',
      formattedSpent: formatCurrency(0),
      formattedBudget: formatCurrency(0),
      formattedRemaining: formatCurrency(0),
      formattedOverspent: formatCurrency(0),
    };
  }

  const spent = category.spent || 0;
  const budget = category.budget || 0;

  const progressPercent = calcProgressPercent(spent, budget);
  const remaining = calcRemaining(spent, budget);
  const overspent = calcOverspent(spent, budget);
  const isOver = isOverBudget(spent, budget);
  const isFullyUsed = isBudgetFullyUsed(spent, budget);

  const formattedSpent = formatCurrency(spent);
  const formattedBudget = formatCurrency(budget);
  const formattedRemaining = formatCurrency(remaining);
  const formattedOverspent = formatCurrency(overspent);

  let statusText = `${formattedRemaining} left`;
  if (isOver) {
    statusText = `Over budget (+${formattedOverspent})`;
  } else if (isFullyUsed) {
    statusText = 'Budget fully used';
  }

  return {
    progressPercent,
    remaining,
    overspent,
    isOver,
    isFullyUsed,
    statusText,
    formattedSpent,
    formattedBudget,
    formattedRemaining,
    formattedOverspent,
  };
}

export function useTotalCategoryStats() {
  const categories = useCategoryStore((state) => state.categories);
  const totalBudget = categories.reduce((sum, c) => sum + (c.budget || 0), 0);
  const totalSpent = categories.reduce((sum, c) => sum + (c.spent || 0), 0);

  return useCategoryStats({
    id: 'total',
    name: 'Total Budget',
    budget: totalBudget,
    spent: totalSpent,
    color: 'charcoal',
    icon: 'wallet',
  });
}

export default useCategoryStats;
