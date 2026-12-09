import React, { useMemo, useState } from 'react';
import type {
  FilterValues,
  TransactionNavbarProps,
} from '../../../types/transactiontypes';
import TransactionFilterBar from '../filter/TransactionFilterBar';
import TransactionButton from './TransactionButton';
import TransactionFilter from './TransactionFilter';
import TransactionSearch from './TransactionSearch';

const INITIAL_FILTERS: FilterValues = {
  category: 'all',
  method: 'all',
  dateRange: null,
};

export const TransactionNavbar: React.FC<TransactionNavbarProps> = ({
  search: controlledSearch,
  onSearchChange,
  filters: controlledFilters,
  onFiltersChange,
  onAddClick,
}) => {
  const [internalSearch, setInternalSearch] = useState('');
  const [showFilters, setShowFilters] = useState(false);
  const [internalFilters, setInternalFilters] =
    useState<FilterValues>(INITIAL_FILTERS);

  const search = controlledSearch ?? internalSearch;
  const filters = controlledFilters ?? internalFilters;

  const activeFilterCount = useMemo(() => {
    let count = 0;
    if (filters.category !== 'all') count += 1;
    if (filters.method !== 'all') count += 1;
    if (filters.dateRange !== null) count += 1;
    return count;
  }, [filters]);

  const handleSearch = (val: string) => {
    setInternalSearch(val);
    onSearchChange?.(val);
  };

  const handleFilterChange = <K extends keyof FilterValues>(
    key: K,
    value: FilterValues[K]
  ) => {
    const next = { ...filters, [key]: value };
    setInternalFilters(next);
    onFiltersChange?.(next);
  };

  const handleClearFilters = () => {
    setInternalFilters(INITIAL_FILTERS);
    onFiltersChange?.(INITIAL_FILTERS);
  };

  return (
    <div className="flex flex-col gap-3 w-full">
      <div className="flex flex-col sm:flex-row sm:items-center gap-2.5 w-full">
        <TransactionSearch value={search} onChange={handleSearch} />

        <div className="flex items-center justify-between sm:justify-end gap-2 w-full sm:w-auto shrink-0">
          <TransactionFilter
            active={showFilters}
            activeCount={activeFilterCount}
            onClick={() => setShowFilters((prev) => !prev)}
          />
          <TransactionButton onClick={onAddClick} />
        </div>
      </div>

      {showFilters && (
        <TransactionFilterBar
          values={filters}
          onChange={handleFilterChange}
          onClear={handleClearFilters}
        />
      )}
    </div>
  );
};

export default TransactionNavbar;
