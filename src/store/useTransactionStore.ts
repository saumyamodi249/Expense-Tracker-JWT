import { create } from 'zustand';
import type { FilterValues, TransactionRow } from '../types/transactiontypes';

const INITIAL_FILTERS: FilterValues = {
  category: 'all',
  method: 'all',
  dateRange: null,
};

interface TransactionStore {
  search: string;
  filters: FilterValues;
  formOpen: boolean;
  editingTx: TransactionRow | null;
  receiptTx: TransactionRow | null;
  deletingTx: TransactionRow | null;

  setSearch: (search: string) => void;
  setFilters: (filters: FilterValues) => void;
  openAddModal: () => void;
  openEditModal: (tx: TransactionRow) => void;
  closeFormModal: () => void;
  setReceiptTx: (tx: TransactionRow | null) => void;
  setDeletingTx: (tx: TransactionRow | null) => void;
}

export const useTransactionStore = create<TransactionStore>((set) => ({
  search: '',
  filters: INITIAL_FILTERS,
  formOpen: false,
  editingTx: null,
  receiptTx: null,
  deletingTx: null,

  setSearch: (search) => set({ search }),
  setFilters: (filters) => set({ filters }),
  openAddModal: () => set({ editingTx: null, formOpen: true }),
  openEditModal: (tx) => set({ editingTx: tx, formOpen: true }),
  closeFormModal: () => set({ formOpen: false, editingTx: null }),
  setReceiptTx: (receiptTx) => set({ receiptTx }),
  setDeletingTx: (deletingTx) => set({ deletingTx }),
}));

export default useTransactionStore;
