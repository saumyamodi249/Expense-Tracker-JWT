export type PaymentMethod = 'Card' | 'Wallet' | 'Bank Transfer' | 'Cash';

export interface FilterValues {
  category: string;
  method: string;
  dateRange: [string, string] | null;
}

export interface TransactionFilterBarProps {
  values: FilterValues;
  onChange: <K extends keyof FilterValues>(key: K, value: FilterValues[K]) => void;
  onClear: () => void;
}

export interface DateRangeFilterProps {
  resetKey: number;
  onChange: (range: [string, string] | null) => void;
}

export interface CategoryFilterSelectProps {
  value: string;
  onChange: (value: string) => void;
}

export interface MethodFilterSelectProps {
  value: string;
  onChange: (value: string) => void;
}

export interface ClearFiltersButtonProps {
  disabled: boolean;
  onClear: () => void;
}

export interface TransactionSearchProps {
  value?: string;
  onChange?: (value: string) => void;
  placeholder?: string;
}

export interface TransactionFilterProps {
  active?: boolean;
  activeCount?: number;
  onClick?: () => void;
}

export interface TransactionButtonProps {
  onClick?: () => void;
}

export interface TransactionNavbarProps {
  search?: string;
  onSearchChange?: (value: string) => void;
  filters?: FilterValues;
  onFiltersChange?: (filters: FilterValues) => void;
  onAddClick?: () => void;
}

export interface TransactionRow {
  id: string;
  title: string;
  categoryId: string;
  categoryName: string;
  method: PaymentMethod;
  date: string;
  time?: string;
  amount: number;
  notes?: string;
}

export interface TransactionListProps {
  search?: string;
  filters?: FilterValues;
  onView?: (item: TransactionRow) => void;
  onEdit?: (item: TransactionRow) => void;
  onDelete?: (item: TransactionRow) => void;
}

export interface TableHeaderOptions {
  onView?: (item: TransactionRow) => void;
  onEdit?: (item: TransactionRow) => void;
  onDelete: (item: TransactionRow) => void;
}

export interface TitleCellProps {
  title: string;
  notes?: string;
}

export interface CategoryCellProps {
  categoryId: string;
}

export interface MethodCellProps {
  method: PaymentMethod;
}

export interface RowActionsCellProps {
  record: TransactionRow;
  onView?: (item: TransactionRow) => void;
  onEdit?: (item: TransactionRow) => void;
  onDelete: (item: TransactionRow) => void;
}

export interface PaginationNextOrPrevProps {
  currentPage: number;
  pageSize: number;
  total: number;
  onPageChange: (page: number) => void;
}

export interface TransactionsPaginationProps {
  currentPage: number;
  pageSize: number;
  total: number;
  onPageChange: (page: number) => void;
}

export interface TransactionFormValues {
  title: string;
  amount: number;
  categoryId: string;
  date: string;
  method: PaymentMethod;
  notes?: string;
}

export interface TransactionFormModalProps {
  open: boolean;
  editingTransaction: TransactionRow | null;
  onClose: () => void;
}

export interface TransactionReceiptModalProps {
  transaction: TransactionRow | null;
  onClose: () => void;
  onEdit?: (item: TransactionRow) => void;
}

export interface DeleteTransactionModalProps {
  transaction: TransactionRow | null;
  onCancel: () => void;
  onConfirm: () => void;
}

export interface TransactionFormActionsProps {
  isEditing: boolean;
  onCancel: () => void;
}
