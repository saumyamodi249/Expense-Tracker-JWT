import { create } from 'zustand';
import type { IncomeExpenseView } from '../types/dashboardtypes';

interface DashboardStore {
  incomeExpenseView: IncomeExpenseView;
  isTransactionModalOpen: boolean;

  setIncomeExpenseView: (view: IncomeExpenseView) => void;
  openTransactionModal: () => void;
  closeTransactionModal: () => void;
}

export const useDashboardStore = create<DashboardStore>((set) => ({
  incomeExpenseView: 'bar',
  isTransactionModalOpen: false,

  setIncomeExpenseView: (incomeExpenseView) => set({ incomeExpenseView }),
  openTransactionModal: () => set({ isTransactionModalOpen: true }),
  closeTransactionModal: () => set({ isTransactionModalOpen: false }),
}));

export default useDashboardStore;
