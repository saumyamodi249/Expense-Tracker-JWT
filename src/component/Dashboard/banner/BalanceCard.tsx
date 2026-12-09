import React, { useMemo } from 'react';
import { useCategoryStore } from '../../../store/useCategoryStore';
import { useDashboardStore } from '../../../store/useDashboardStore';
import TransactionFormModal from '../../Transactions/modals/TransactionFormModal';
import { useDashboardExport } from '../hooks/useDashboardExport';
import { calculateCategoryDashboardTotals } from '../utils/BudgetExpensesSaving';
import BalanceExport from './BalanceExport';
import BalanceInfo from './BalanceInfo';

const BalanceCard: React.FC = () => {
  const categories = useCategoryStore((s) => s.categories);
  const formOpen = useDashboardStore((s) => s.isTransactionModalOpen);
  const openTransactionModal = useDashboardStore((s) => s.openTransactionModal);
  const closeTransactionModal = useDashboardStore((s) => s.closeTransactionModal);
  const handleExport = useDashboardExport();

  const savings = useMemo(
    () => calculateCategoryDashboardTotals(categories).savings,
    [categories]
  );

  return (
    <>
      <div className="w-full rounded-2xl bg-gradient-to-br from-primary via-slate-700 to-primary px-4 py-3.5 sm:px-6 sm:py-5 lg:px-8 lg:py-6 text-on-brand shadow-md flex flex-col md:flex-row md:items-center md:justify-between gap-3.5 sm:gap-5 lg:gap-6">
        <BalanceInfo savings={savings} />
        <BalanceExport
          onAddTransaction={openTransactionModal}
          onExport={handleExport}
        />
      </div>

      <TransactionFormModal
        open={formOpen}
        editingTransaction={null}
        onClose={closeTransactionModal}
      />
    </>
  );
};

export default BalanceCard;
