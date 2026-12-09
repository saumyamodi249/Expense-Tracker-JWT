import React from 'react';
import { message } from 'antd';
import { useShallow } from 'zustand/react/shallow';
import { useCategoryStore } from '../../../store/useCategoryStore';
import { useTransactionStore } from '../../../store/useTransactionStore';
import TransactionHeader from '../header/TransactionHeader';
import DeleteTransactionModal from '../modals/DeleteTransactionModal';
import TransactionFormModal from '../modals/TransactionFormModal';
import TransactionReceiptModal from '../modals/TransactionReceiptModal';
import TransactionsTable from '../table/TransactionsTable';
import TransactionNavbar from '../toolbar/TransactionNavbar';

export const TransactionsPage: React.FC = () => {
  const deleteTransaction = useCategoryStore((s) => s.deleteTransaction);
  const {
    search,
    filters,
    formOpen,
    editingTx,
    receiptTx,
    deletingTx,
    setSearch,
    setFilters,
    openAddModal,
    openEditModal,
    closeFormModal,
    setReceiptTx,
    setDeletingTx,
  } = useTransactionStore(
    useShallow((s) => ({
      search: s.search,
      filters: s.filters,
      formOpen: s.formOpen,
      editingTx: s.editingTx,
      receiptTx: s.receiptTx,
      deletingTx: s.deletingTx,
      setSearch: s.setSearch,
      setFilters: s.setFilters,
      openAddModal: s.openAddModal,
      openEditModal: s.openEditModal,
      closeFormModal: s.closeFormModal,
      setReceiptTx: s.setReceiptTx,
      setDeletingTx: s.setDeletingTx,
    }))
  );

  const handleConfirmDelete = () => {
    if (!deletingTx) return;
    deleteTransaction(deletingTx.id);
    message.success('Transaction deleted');
    setDeletingTx(null);
  };

  return (
    <div className="flex flex-col gap-2.5 sm:gap-3 lg:gap-4 w-full pb-2 font-sans">
      <TransactionHeader />

      <TransactionNavbar
        search={search}
        onSearchChange={setSearch}
        filters={filters}
        onFiltersChange={setFilters}
        onAddClick={openAddModal}
      />

      <TransactionsTable
        search={search}
        filters={filters}
        onView={setReceiptTx}
        onEdit={openEditModal}
        onDelete={setDeletingTx}
      />

      <TransactionFormModal
        open={formOpen}
        editingTransaction={editingTx}
        onClose={closeFormModal}
      />

      <TransactionReceiptModal
        transaction={receiptTx}
        onClose={() => setReceiptTx(null)}
        onEdit={(item) => {
          setReceiptTx(null);
          openEditModal(item);
        }}
      />

      <DeleteTransactionModal
        transaction={deletingTx}
        onCancel={() => setDeletingTx(null)}
        onConfirm={handleConfirmDelete}
      />
    </div>
  );
};

export default TransactionsPage;
