// src/features/Categories/components/grid/CategoryCardHeader.tsx
import React from 'react';
import { getCategoryIconElement, normalizeCategoryColor } from '../constants/categoryConstants';

interface CategoryCardHeaderProps {
  name: string;
  color: string;
  icon: string;
}

export const CategoryCardHeader: React.FC<CategoryCardHeaderProps> = ({
  name,
  color,
  icon,
}) => {
  const colorKey = normalizeCategoryColor(color);

  return (
    <div className="flex flex-col gap-2 lg:gap-3">
      <div
        className={`w-8 h-8 lg:w-10 lg:h-10 rounded-xl lg:rounded-2xl flex items-center justify-center shrink-0 shadow-2xs cat-badge-${colorKey}`}
      >
        {getCategoryIconElement(icon)}
      </div>

      <div className="flex items-center gap-1.5 lg:gap-2">
        <div className={`w-2 h-2 rounded-full shrink-0 cat-dot-${colorKey}`} />
        <h3 className="text-xs lg:text-sm font-bold text-font m-0 tracking-tight line-clamp-1">
          {name}
        </h3>
      </div>
    </div>
  );
};

export default CategoryCardHeader;
