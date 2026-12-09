import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import type {
  Category,
  TransactionItem,
  CreateCategoryDTO,
  LogTransactionDTO,
} from '../types/categorytypes';
import Currency from '../component/Profile/utils/Currency';

interface CategoryState {
  categories: Category[];
  transactions: TransactionItem[];
  searchQuery: string;
  activeCategoryId: string | null;
  isAddModalOpen: boolean;
  isDrawerOpen: boolean;

  // Actions
  addCategory: (dto: CreateCategoryDTO) => void;
  deleteCategory: (categoryId: string) => void;
  updateLimit: (categoryId: string, newLimit: number) => void;
  logTransaction: (dto: LogTransactionDTO) => void;
  updateTransaction: (transactionId: string, dto: LogTransactionDTO) => void;
  deleteTransaction: (transactionId: string) => void;
  convertAllAmounts: (fromCurrency: string, toCurrency: string) => void;
  setSearchQuery: (query: string) => void;
  openAddModal: () => void;
  closeAddModal: () => void;
  openDrawer: (categoryId: string) => void;
  closeDrawer: () => void;
}

export const useCategoryStore = create<CategoryState>()(
  persist(
    (set) => ({
      categories: [],
      transactions: [],
      searchQuery: '',
      activeCategoryId: null,
      isAddModalOpen: false,
      isDrawerOpen: false,

      // 1. Add Category
      addCategory: (dto) =>
        set((state) => {
          const now = new Date();
          const categoryId = `${dto.isDefault ? 'default' : 'custom'}-${now.getTime()}`;
          const initialSpent = Math.max(0, Number(dto.initialSpent) || 0);

          const initialTx: TransactionItem[] =
            initialSpent > 0
              ? [
                  {
                    id: `tx-init-${now.getTime()}`,
                    categoryId,
                    amount: initialSpent,
                    note: `Initial spent (${dto.name.trim()})`,
                    date: now.toLocaleDateString('en-US', {
                      month: 'short',
                      day: '2-digit',
                    }),
                    time: now.toLocaleTimeString('en-US', {
                      hour: 'numeric',
                      minute: '2-digit',
                      hour12: true,
                    }),
                  },
                ]
              : [];

          return {
            categories: [
              ...state.categories,
              {
                id: categoryId,
                name: dto.name.trim(),
                budget: Number(dto.budget) || 0,
                spent: initialSpent,
                color: dto.color,
                icon: dto.icon,
                isDefault: Boolean(dto.isDefault),
              },
            ],
            transactions: [...initialTx, ...state.transactions],
          };
        }),

      // 2. Delete Category
      deleteCategory: (categoryId) =>
        set((state) => ({
          categories: state.categories.filter((c) => c.id !== categoryId),
          activeCategoryId: state.activeCategoryId === categoryId ? null : state.activeCategoryId,
          isDrawerOpen: state.activeCategoryId === categoryId ? false : state.isDrawerOpen,
        })),

      // 3. Update Budget Limit
      updateLimit: (categoryId, newLimit) =>
        set((state) => ({
          categories: state.categories.map((c) =>
            c.id === categoryId ? { ...c, budget: Math.max(0, newLimit) } : c
          ),
        })),

      // 4. Log Transaction
      logTransaction: (dto) => {
        const amount = Math.max(0, Number(dto.amount) || 0);
        const now = new Date();
        const newTx: TransactionItem = {
          id: `tx-${now.getTime()}`,
          categoryId: dto.categoryId,
          amount,
          note: dto.note?.trim() || '',
          date:
            dto.date ||
            now.toLocaleDateString('en-US', {
              month: 'short',
              day: '2-digit',
            }),
          time: now.toLocaleTimeString('en-US', {
            hour: 'numeric',
            minute: '2-digit',
            hour12: true,
          }),
          method: dto.method || 'Card',
          notes: dto.notes?.trim() || undefined,
        };

        set((state) => ({
          categories: state.categories.map((c) =>
            c.id === dto.categoryId ? { ...c, spent: (c.spent || 0) + amount } : c
          ),
          transactions: [newTx, ...state.transactions],
        }));
      },

      // 5. Update Transaction
      updateTransaction: (transactionId, dto) =>
        set((state) => {
          const target = state.transactions.find((t) => t.id === transactionId);
          if (!target) return state;

          const nextAmount = Math.max(0, Number(dto.amount) || 0);
          const updatedTransactions = state.transactions.map((t) =>
            t.id === transactionId
              ? {
                  ...t,
                  categoryId: dto.categoryId,
                  amount: nextAmount,
                  note: dto.note?.trim() || '',
                  date: dto.date || t.date,
                  method: dto.method || t.method || 'Card',
                  notes:
                    dto.notes !== undefined
                      ? dto.notes.trim() || undefined
                      : t.notes,
                }
              : t
          );

          const updatedCategories = state.categories.map((c) => {
            let spent = c.spent || 0;
            if (c.id === target.categoryId) {
              spent = Math.max(0, spent - target.amount);
            }
            if (c.id === dto.categoryId) {
              spent = spent + nextAmount;
            }
            return { ...c, spent };
          });

          return {
            categories: updatedCategories,
            transactions: updatedTransactions,
          };
        }),

      // 6. Delete Transaction
      deleteTransaction: (transactionId) =>
        set((state) => {
          const target = state.transactions.find((t) => t.id === transactionId);
          return {
            categories: target
              ? state.categories.map((c) =>
                  c.id === target.categoryId
                    ? { ...c, spent: Math.max(0, (c.spent || 0) - target.amount) }
                    : c
                )
              : state.categories,
            transactions: state.transactions.filter((t) => t.id !== transactionId),
          };
        }),

      // 7. Convert all category budgets/spent & transaction amounts on currency change
      convertAllAmounts: (fromCurrency, toCurrency) =>
        set((state) => {
          if (fromCurrency === toCurrency) return state;
          return {
            categories: state.categories.map((c) => ({
              ...c,
              budget:
                c.budget != null
                  ? Currency.convertCurrency(c.budget, fromCurrency, toCurrency)
                  : c.budget,
              spent: Currency.convertCurrency(c.spent || 0, fromCurrency, toCurrency),
            })),
            transactions: state.transactions.map((t) => ({
              ...t,
              amount: Currency.convertCurrency(t.amount, fromCurrency, toCurrency),
            })),
          };
        }),

      // UI Helpers
      setSearchQuery: (query) => set({ searchQuery: query }),
      openAddModal: () => set({ isAddModalOpen: true }),
      closeAddModal: () => set({ isAddModalOpen: false }),
      openDrawer: (categoryId) => set({ activeCategoryId: categoryId, isDrawerOpen: true }),
      closeDrawer: () => set({ activeCategoryId: null, isDrawerOpen: false }),
    }),
    {
      name: 'expense_tracker_categories_store',
      storage: createJSONStorage(() => localStorage),
      partialize: (state) => ({
        categories: state.categories,
        transactions: state.transactions,
      }),
    }
  )
);

export const syncCategoryUser = (userId: string) => {
  const nextName = `expense_tracker_categories_store_${userId}`;
  if (useCategoryStore.persist.getOptions().name === nextName) {
    return;
  }

  useCategoryStore.persist.setOptions({ name: nextName });

  const hasSavedData =
    typeof window !== 'undefined' && Boolean(localStorage.getItem(nextName));

  if (!hasSavedData) {
    useCategoryStore.setState({
      categories: [],
      transactions: [],
      searchQuery: '',
      activeCategoryId: null,
      isAddModalOpen: false,
      isDrawerOpen: false,
    });
  } else {
    useCategoryStore.persist.rehydrate();
  }
};

export default useCategoryStore;
