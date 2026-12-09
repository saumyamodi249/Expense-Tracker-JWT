import React from 'react';
import { Empty } from 'antd';

export const TransactionEmptyState: React.FC = () => {
  return (
    <Empty
      image={Empty.PRESENTED_IMAGE_SIMPLE}
      description={
        <div className="text-sm text-font-secondary">
          No matching transactions found
        </div>
      }
    />
  );
};

export default TransactionEmptyState;
