import React, { useState } from 'react';
import { Card } from 'antd';
import type { TransactionFilterBarProps } from '../../../types/transactiontypes';
import CategoryFilterSelect from './CategoryFilterSelect';
import ClearFiltersButton from './ClearFiltersButton';
import DateRangeFilter from './DateRangeFilter';
import MethodFilterSelect from './MethodFilterSelect';

export const TransactionFilterBar: React.FC<TransactionFilterBarProps> = ({
  values,
  onChange,
  onClear,
}) => {
  const [resetKey, setResetKey] = useState(0);

  const hasActiveFilters =
    values.category !== 'all' ||
    values.method !== 'all' ||
    values.dateRange !== null;

  const handleClear = () => {
    setResetKey((k) => k + 1);
    onClear();
  };

  return (
    <Card
      size="small"
      className="compact-filter-bar rounded-2xl bg-sidebar border-border w-full"
    >
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 items-end gap-1.5 sm:gap-2.5 lg:gap-4">
        <div className="order-1">
          <CategoryFilterSelect
            value={values.category}
            onChange={(val) => onChange('category', val)}
          />
        </div>

        <div className="order-2 sm:order-3">
          <MethodFilterSelect
            value={values.method}
            onChange={(val) => onChange('method', val)}
          />
        </div>

        <div className="col-span-2 sm:col-span-1 order-3 sm:order-2">
          <DateRangeFilter
            resetKey={resetKey}
            onChange={(range) => onChange('dateRange', range)}
          />
        </div>

        <div className="col-span-2 sm:col-span-3 lg:col-span-1 order-4 flex justify-end">
          <ClearFiltersButton
            disabled={!hasActiveFilters}
            onClear={handleClear}
          />
        </div>
      </div>
    </Card>
  );
};

export default TransactionFilterBar;
