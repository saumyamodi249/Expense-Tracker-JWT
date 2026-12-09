import { useNavigate } from 'react-router-dom';
import { useTotalCategoryStats } from '../../Categories/hooks/useCategoryCalculationAndValidator';
import { useCategoryStore } from '../../../store/useCategoryStore';
import useProfileStore from '../../../store/useProfileStore';
import Currency from '../utils/Currency';
import { formatBudgetPreview } from '../utils/profileCalculations';

export function useDashboardPreview() {
  const navigate = useNavigate();
  const currency = useProfileStore((s) => s.account.currency) || 'USD';
  const transactions = useCategoryStore((s) => s.transactions);
  const categories = useCategoryStore((s) => s.categories);
  const {
    progressPercent,
    remaining,
    overspent,
    isOver,
    isFullyUsed,
    formattedSpent,
    formattedBudget,
  } = useTotalCategoryStats();

  const { liveBudget, liveSpent, statusText } = formatBudgetPreview(
    formattedBudget,
    formattedSpent,
    remaining,
    overspent,
    isOver,
    isFullyUsed,
    currency
  );

  const recentItems = transactions.slice(0, 3).map((tx) => {
    const cat = categories.find((c) => c.id === tx.categoryId);
    const note =
      tx.note &&
      tx.note.trim() !== '' &&
      tx.note !== 'Expense' &&
      tx.note !== 'Expense entry'
        ? tx.note
        : '';

    return {
      id: tx.id,
      categoryName: cat?.name || 'General Expense',
      iconName: cat?.icon,
      colorKey: cat?.color || 'charcoal',
      note,
      date: tx.date,
      time: tx.time,
      formattedAmount: `-${Currency.formatCurrency(tx.amount, currency)}`,
    };
  });

  return {
    liveBudget,
    liveSpent,
    statusText,
    progressPercent,
    isOver,
    recentItems,
    onViewAll: () => navigate('/transactions'),
  };
}
