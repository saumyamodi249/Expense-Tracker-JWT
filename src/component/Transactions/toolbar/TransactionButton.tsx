import React from 'react';
import { Button } from 'antd';
import { FiPlus } from 'react-icons/fi';
import type { TransactionButtonProps } from '../../../types/transactiontypes';

export const TransactionButton: React.FC<TransactionButtonProps> = ({
  onClick,
}) => {
  return (
    <Button
      type="primary"
      shape="round"
      icon={<FiPlus size={16} />}
      onClick={onClick}
      className="h-8 sm:h-9 lg:h-10 px-3 sm:px-3.5 lg:px-4 text-xs lg:text-sm font-semibold bg-primary hover:bg-primary-hover text-on-brand border-none flex items-center gap-1.5 shadow-xs cursor-pointer shrink-0"
    >
      Add Transaction
    </Button>
  );
};

export default TransactionButton;
