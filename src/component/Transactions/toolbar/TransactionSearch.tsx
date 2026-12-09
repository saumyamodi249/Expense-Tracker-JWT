import React from 'react';
import { Input } from 'antd';
import { FiSearch } from 'react-icons/fi';
import type { TransactionSearchProps } from '../../../types/transactiontypes';

export const TransactionSearch: React.FC<TransactionSearchProps> = ({
  value,
  onChange,
  placeholder = 'Search transactions...',
}) => {
  return (
    <Input
      allowClear
      value={value}
      onChange={(e) => onChange?.(e.target.value)}
      prefix={<FiSearch size={15} className="text-font-tertiary mr-1" />}
      placeholder={placeholder}
      className="w-full sm:flex-1 min-w-0 h-8 sm:h-9 lg:h-10 rounded-full bg-sidebar border-border text-font text-xs lg:text-sm px-3 sm:px-4 shadow-2xs"
    />
  );
};

export default TransactionSearch;
