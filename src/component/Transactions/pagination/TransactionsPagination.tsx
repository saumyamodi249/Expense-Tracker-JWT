import React from 'react';
import type { TransactionsPaginationProps } from '../../../types/transactiontypes';
import PaginationNextOrPrev from './PaginationNextOrPrev';

export const TransactionsPagination: React.FC<TransactionsPaginationProps> = ({
  currentPage,
  pageSize,
  total,
  onPageChange,
}) => {
  if (total === 0) return null;

  const start = (currentPage - 1) * pageSize + 1;
  const end = Math.min(currentPage * pageSize, total);

  return (
    <div className="flex items-center justify-between gap-2 px-1">
      <div className="text-[11px] sm:text-xs text-font-secondary whitespace-nowrap">
        Showing {start}–{end} of {total}
      </div>

      <PaginationNextOrPrev
        currentPage={currentPage}
        pageSize={pageSize}
        total={total}
        onPageChange={onPageChange}
      />
    </div>
  );
};

export default TransactionsPagination;
