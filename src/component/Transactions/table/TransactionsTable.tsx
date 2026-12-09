import React, { useMemo, useState } from 'react';
import { Table } from 'antd';
import type {
  TransactionListProps,
  TransactionRow,
} from '../../../types/transactiontypes';
import { useCategoryStore } from '../../../store/useCategoryStore';
import { formatDateYYYYMMDD } from '../../Categories/utils/categoryCalculations';
import TransactionsPagination from '../pagination/TransactionsPagination';
import TransactionEmptyState from './TransactionEmptyState';
import { getTransactionTableColumns } from './TransactionsTableHeader';

const PAGE_SIZE = 6;

export const TransactionsTable: React.FC<TransactionListProps> = ({
  search = '',
  filters,
  onView,
  onEdit,
  onDelete,
}) => {
  const categories = useCategoryStore((s) => s.categories);
  const transactions = useCategoryStore((s) => s.transactions);

  const [currentPage, setCurrentPage] = useState(1);

  const rows = useMemo<TransactionRow[]>(() => {
    const categoryMap = new Map(categories.map((c) => [c.id, c.name]));
    const query = search.trim().toLowerCase();

    return transactions
      .map((tx) => ({
        id: tx.id,
        title: tx.note || 'Expense entry',
        categoryId: tx.categoryId,
        categoryName: categoryMap.get(tx.categoryId) ?? 'Uncategorized',
        method: tx.method ?? ('Card' as const),
        date: tx.date,
        time: tx.time,
        amount: tx.amount,
        notes: tx.notes,
      }))
      .filter((row) => {
        if (
          filters?.category &&
          filters.category !== 'all' &&
          row.categoryId !== filters.category
        ) {
          return false;
        }
        if (
          filters?.method &&
          filters.method !== 'all' &&
          row.method !== filters.method
        ) {
          return false;
        }
        if (filters?.dateRange) {
          const [from, to] = filters.dateRange;
          const isoDate = formatDateYYYYMMDD(row.date);
          if (isoDate < from || isoDate > to) return false;
        }
        if (query) {
          const text =
            `${row.title} ${row.categoryName} ${row.method} ${row.date} ${row.amount}`.toLowerCase();
          if (!text.includes(query)) return false;
        }
        return true;
      });
  }, [categories, transactions, search, filters]);

  const total = rows.length;
  const totalPages = Math.max(1, Math.ceil(total / PAGE_SIZE));
  const safePage = Math.min(currentPage, totalPages);
  const startIndex = (safePage - 1) * PAGE_SIZE;
  const paginatedRows = rows.slice(startIndex, startIndex + PAGE_SIZE);

  const columns = useMemo(
    () =>
      getTransactionTableColumns({
        onView,
        onEdit,
        onDelete: (item) => onDelete?.(item),
      }),
    [onView, onEdit, onDelete]
  );

  return (
    <div className="flex flex-col gap-4 w-full min-w-0">
      <div className="w-full min-w-0 rounded-2xl border border-border bg-sidebar overflow-hidden shadow-2xs">
        <Table<TransactionRow>
          rowKey="id"
          className="transactions-table"
          columns={columns}
          dataSource={paginatedRows}
          pagination={false}
          onRow={(record) => ({
            className: 'transition-colors cursor-default',
            onDoubleClick: () => onView?.(record),
          })}
          locale={{
            emptyText: <TransactionEmptyState />,
          }}
        />
      </div>

      <TransactionsPagination
        currentPage={safePage}
        pageSize={PAGE_SIZE}
        total={total}
        onPageChange={setCurrentPage}
      />
    </div>
  );
};

export default TransactionsTable;
