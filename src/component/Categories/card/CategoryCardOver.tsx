// src/component/Categories/card/CategoryCardOver.tsx
import React from 'react';
import type { Category } from '../../../types/categorytypes';
import { useCategoryStats } from '../hooks/useCategoryCalculationAndValidator';

interface CategoryCardOverProps {
  category: Category;
}

export const CategoryCardOver: React.FC<CategoryCardOverProps> = ({ category }) => {
  const {
    formattedSpent,
    formattedBudget,
    isOver,
    isFullyUsed,
    progressPercent,
  } = useCategoryStats(category);

  return (
    <div className="flex flex-wrap items-center justify-between gap-x-1.5 gap-y-0.5 text-[10px] sm:text-[11px] lg:text-xs font-medium">
      <div
        className={`tabular-nums ${
          isOver ? 'text-error font-semibold' : 'text-font-secondary'
        }`}
      >
        {formattedSpent} of {formattedBudget}
      </div>
      <div
        className={`whitespace-nowrap ${
          isOver
            ? 'text-[10px] lg:text-[11px] text-error font-bold'
            : isFullyUsed
              ? 'text-[10px] lg:text-[11px] text-font-secondary font-semibold'
              : 'text-[10px] lg:text-[11px] text-font-secondary'
        }`}
      >
        {isOver ? (
          <div>{progressPercent}% Over Used</div>
        ) : isFullyUsed ? (
          <div>Budget fully used</div>
        ) : (
          <div>{progressPercent}% Used</div>
        )}
      </div>
    </div>
  );
};

export default CategoryCardOver;
