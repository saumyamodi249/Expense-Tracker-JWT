import React from 'react';
import { Button } from 'antd';
import type { ClearFiltersButtonProps } from '../../../types/transactiontypes';

export const ClearFiltersButton: React.FC<ClearFiltersButtonProps> = ({
  disabled,
  onClear,
}) => {
  return (
    <Button
      type="primary"
      danger
      shape="round"
      disabled={disabled}
      onClick={onClear}
      className="w-auto lg:w-full h-7 sm:h-8 lg:h-[42px] px-3 sm:px-4 lg:px-5 text-[11px] sm:text-xs font-semibold bg-red-600 hover:bg-red-700 text-white border-none disabled:bg-background-secondary disabled:text-font-tertiary cursor-pointer"
    >
      Clear filters
    </Button>
  );
};

export default ClearFiltersButton;
