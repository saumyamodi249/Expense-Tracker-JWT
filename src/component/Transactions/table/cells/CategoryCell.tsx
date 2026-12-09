import React from 'react';
import type { CategoryCellProps } from '../../../../types/transactiontypes';
import { useCategoryStore } from '../../../../store/useCategoryStore';

export const CategoryCell: React.FC<CategoryCellProps> = ({ categoryId }) => {
  const categories = useCategoryStore((s) => s.categories);
  const category = categories.find((c) => c.id === categoryId);
  const name = category?.name ?? 'Uncategorized';
  const color = category?.color ?? 'charcoal';

  return (
    <div className="inline-flex items-center gap-1 sm:gap-1.5 lg:gap-2 text-[11px] sm:text-xs lg:text-sm font-medium text-font">
      <div className={`w-1.5 h-1.5 sm:w-2 sm:h-2 rounded-full shrink-0 cat-dot-${color}`} />
      <div className="truncate max-w-[60px] sm:max-w-[85px] lg:max-w-[130px]">{name}</div>
    </div>
  );
};

export default CategoryCell;
