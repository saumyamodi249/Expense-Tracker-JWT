import React from 'react';
import { Select } from 'antd';
import type { MethodFilterSelectProps } from '../../../types/transactiontypes';

const METHOD_OPTIONS = [
  { label: 'All', value: 'all' },
  { label: 'Card', value: 'Card' },
  { label: 'Wallet', value: 'Wallet' },
  { label: 'Bank Transfer', value: 'Bank Transfer' },
  { label: 'Cash', value: 'Cash' },
];

export const MethodFilterSelect: React.FC<MethodFilterSelectProps> = ({
  value,
  onChange,
}) => {
  return (
    <div className="w-full min-w-0">
      <div className="text-[11px] sm:text-xs font-medium text-font-secondary mb-1 sm:mb-1.5">
        Method
      </div>
      <Select
        className="w-full"
        value={value}
        onChange={onChange}
        options={METHOD_OPTIONS}
      />
    </div>
  );
};

export default MethodFilterSelect;
