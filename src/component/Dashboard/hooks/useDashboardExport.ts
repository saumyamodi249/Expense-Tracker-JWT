import { message } from 'antd';
import { useCategoryStore } from '../../../store/useCategoryStore';
import type { Category, TransactionItem } from '../../../types/categorytypes';
import type { Expense } from '../../../types/dashboardtypes';

function mapTransactionsToExpenses(
  transactions: TransactionItem[],
  categories: Category[]
): Expense[] {
  const categoryNames = new Map(categories.map((c) => [c.id, c.name]));

  return transactions.map((tx) => ({
    id: tx.id,
    title: tx.note,
    category: categoryNames.get(tx.categoryId) || 'Uncategorized',
    amount: Number(tx.amount) || 0,
    date: tx.date,
    method: tx.method,
    notes: tx.notes,
  }));
}

function exportExpensesToCsv(
  expenses: Expense[],
  filename = 'dashboard-expenses.csv'
): void {
  const safeCell = (val: string | number = '') =>
    `"${String(val).replace(/"/g, '""')}"`;

  const header = 'ID,Title,Category,Amount,Date,Method,Notes';
  const rows = expenses.map((e) =>
    [e.id, e.title, e.category, e.amount.toFixed(2), e.date, e.method, e.notes]
      .map(safeCell)
      .join(',')
  );

  const blob = new Blob([[header, ...rows].join('\n')], {
    type: 'text/csv;charset=utf-8;',
  });

  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  link.click();
  setTimeout(() => URL.revokeObjectURL(url), 0);
}

export function useDashboardExport() {
  const categories = useCategoryStore((s) => s.categories);
  const transactions = useCategoryStore((s) => s.transactions);

  const handleExport = () => {
    const exportRows = mapTransactionsToExpenses(transactions, categories);
    exportExpensesToCsv(exportRows);
    message.success('Dashboard expenses exported');
  };

  return handleExport;
}
