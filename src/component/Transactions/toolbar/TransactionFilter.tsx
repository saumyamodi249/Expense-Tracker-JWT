
import React from 'react';
import { Badge, Button } from 'antd';
import { FiSliders } from 'react-icons/fi';
import type { TransactionFilterProps } from '../../../types/transactiontypes';

export const TransactionFilter: React.FC<TransactionFilterProps> = ({
  active = false,
  activeCount = 0,
  onClick,
}) => {
  return (
    <Badge count={activeCount} offset={[-4, 4]}>
      <Button
        type="text"
        shape="round"
        icon={<FiSliders size={15} />}
        onClick={onClick}
        className={`h-8 sm:h-9 lg:h-10 px-3 sm:px-3.5 lg:px-4 text-xs lg:text-sm font-medium border-none shadow-none focus-visible:outline-none flex items-center gap-1.5 lg:gap-2 cursor-pointer ${active || activeCount > 0
            ? 'bg-background-secondary text-font'
            : 'bg-sidebar text-font hover:bg-background-secondary'
          }`}
      >
        Filters
      </Button>
    </Badge>
  );
};

export default TransactionFilter;
