import { normalizeCategoryColor } from '../../Categories/constants/categoryConstants';
import type { Category } from '../../../types/categorytypes';
import type { CategoryExpenseSlice } from '../../../types/dashboardtypes';

export function buildExpenseByCategory(
  categories: Category[]
): CategoryExpenseSlice[] {
  const active = categories.filter((c) => (Number(c.spent) || 0) > 0);
  const totalSpent = active.reduce((sum, c) => sum + (Number(c.spent) || 0), 0);

  return active
    .map((cat) => {
      const value = Number(cat.spent) || 0;
      return {
        id: cat.id,
        name: cat.name,
        value,
        percent: totalSpent > 0 ? Math.round((value / totalSpent) * 100) : 0,
        color: normalizeCategoryColor(cat.color),
       };
    })
    .sort((a, b) => b.value - a.value);
}
