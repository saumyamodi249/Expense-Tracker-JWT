import React from 'react';
import { Select } from 'antd';
import type { CategoryFilterSelectProps } from '../../../types/transactiontypes';
import { useCategoryStore } from '../../../store/useCategoryStore';

export const CategoryFilterSelect: React.FC<CategoryFilterSelectProps> = ({
  value,
  onChange,
}) => {
  const categories = useCategoryStore((s) => s.categories);

  return (
    <div className="w-full min-w-0">
      <div className="text-[11px] sm:text-xs font-medium text-font-secondary mb-1 sm:mb-1.5">
        Category
      </div>
      <Select
        className="w-full"
        value={value}
        onChange={onChange}
        options={[
          { label: 'All', value: 'all' },
          ...categories.map((c) => ({ label: c.name, value: c.id })),
        ]}
      />
    </div>
  );
};

export default CategoryFilterSelect;
