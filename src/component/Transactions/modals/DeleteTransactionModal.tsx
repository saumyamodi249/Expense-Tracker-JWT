import React from 'react';
import { Button, Modal } from 'antd';
import { FiAlertTriangle } from 'react-icons/fi';
import type { DeleteTransactionModalProps } from '../../../types/transactiontypes';
import { formatCurrency } from '../../Categories/utils/categoryCalculations';

export const DeleteTransactionModal: React.FC<DeleteTransactionModalProps> = ({
  transaction,
  onCancel,
  onConfirm,
}) => {
  return (
    <Modal
      open={Boolean(transaction)}
      onCancel={onCancel}
      footer={null}
      width={440}
      className="compact-modal max-w-[calc(100vw-1.5rem)]"
      title={
        <div className="text-base font-bold text-font">
          Delete Transaction
        </div>
      }
    >
      {transaction && (
        <div className="flex flex-col gap-4 pt-2">
          <div className="flex items-start gap-3 p-3.5 rounded-xl border border-red-500/20 bg-red-500/5">
            <FiAlertTriangle
              size={20}
              className="text-red-500 shrink-0 mt-0.5"
            />
            <div className="text-sm text-font-secondary">
              Delete{' '}
              <div className="inline font-semibold text-font">
                {transaction.title}
              </div>{' '}
              (-{formatCurrency(transaction.amount)})? This will also update the
              category spent total.
            </div>
          </div>

          <div className="flex items-center justify-end gap-2">
            <Button
              type="default"
              shape="round"
              onClick={onCancel}
              className="border-border text-font-secondary cursor-pointer"
            >
              Cancel
            </Button>
            <Button
              type="primary"
              danger
              shape="round"
              onClick={onConfirm}
              className="bg-red-600 hover:bg-red-700 text-white border-none font-semibold cursor-pointer"
            >
              Delete
            </Button>
          </div>
        </div>
      )}
    </Modal>
  );
};

export default DeleteTransactionModal;
