import React, { useEffect } from 'react';
import { Divider, Form, Modal, message } from 'antd';
import type {
  TransactionFormModalProps,
  TransactionFormValues,
} from '../../../types/transactiontypes';
import { useCategoryStore } from '../../../store/useCategoryStore';
import { formatDateYYYYMMDD } from '../../Categories/utils/categoryCalculations';
import AmountStatusRow from './form/AmountStatusRow';
import CategoryDateRow from './form/CategoryDateRow';
import NotesTextarea from './form/NotesTextarea';
import TitleField from './form/TitleField';
import TransactionFormActions from './form/TransactionFormActions';

export const TransactionFormModal: React.FC<TransactionFormModalProps> = ({
  open,
  editingTransaction,
  onClose,
}) => {
  const [form] = Form.useForm<TransactionFormValues>();
  const categories = useCategoryStore((s) => s.categories);
  const logTransaction = useCategoryStore((s) => s.logTransaction);
  const updateTransaction = useCategoryStore((s) => s.updateTransaction);

  const isEditing = Boolean(editingTransaction);

  useEffect(() => {
    if (!open) return;

    if (editingTransaction) {
      form.setFieldsValue({
        title: editingTransaction.title,
        amount: editingTransaction.amount,
        categoryId: editingTransaction.categoryId,
        date: formatDateYYYYMMDD(editingTransaction.date),
        method: editingTransaction.method,
        notes: editingTransaction.notes ?? '',
      });
    } else {
      form.setFieldsValue({
        title: '',
        amount: undefined as unknown as number,
        categoryId: categories[0]?.id ?? '',
        date: new Date().toISOString().slice(0, 10),
        method: 'Card',
        notes: '',
      });
    }
  }, [open, editingTransaction, categories, form]);

  const handleFinish = (values: TransactionFormValues) => {
    if (editingTransaction) {
      updateTransaction(editingTransaction.id, {
        categoryId: values.categoryId,
        amount: Number(values.amount) || 0,
        note: values.title.trim(),
        date: values.date,
        method: values.method,
        notes: values.notes,
      });
      message.success('Transaction updated');
    } else {
      logTransaction({
        categoryId: values.categoryId,
        amount: Number(values.amount) || 0,
        note: values.title.trim(),
        date: values.date,
        method: values.method,
        notes: values.notes,
      });
      message.success('Transaction added');
    }
    onClose();
  };

  return (
    <Modal
      open={open}
      onCancel={onClose}
      footer={null}
      centered
      destroyOnClose
      width={440}
      className="compact-modal compact-modal-scroll max-w-[calc(100vw-1.5rem)]"
      title={
        <div className="text-lg sm:text-xl font-bold text-font">
          {isEditing ? 'Edit Transaction' : 'Add Transaction'}
        </div>
      }
    >
      <Divider className="mt-2 mb-3 border-border" />

      <Form<TransactionFormValues>
        form={form}
        layout="vertical"
        requiredMark={false}
        onFinish={handleFinish}
      >
        <TitleField />
        <AmountStatusRow />
        <CategoryDateRow />
        <NotesTextarea />
        <TransactionFormActions isEditing={isEditing} onCancel={onClose} />
      </Form>
    </Modal>
  );
};

export default TransactionFormModal;
