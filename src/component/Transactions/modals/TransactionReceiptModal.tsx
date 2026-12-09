import React from 'react';
import { Button, Divider, Modal } from 'antd';
import type { TransactionReceiptModalProps } from '../../../types/transactiontypes';
import {
  formatCurrency,
  formatDateYYYYMMDD,
} from '../../Categories/utils/categoryCalculations';
import CategoryCell from '../table/cells/CategoryCell';
import MethodCell from '../table/cells/MethodCell';

export const TransactionReceiptModal: React.FC<
  TransactionReceiptModalProps
> = ({ transaction, onClose, onEdit }) => {
  return (
    <Modal
      open={Boolean(transaction)}
      onCancel={onClose}
      footer={null}
      width={440}
      className="compact-modal compact-modal-scroll max-w-[calc(100vw-1.5rem)]"
      title={
        <div className="text-[11px] font-semibold uppercase tracking-wider text-font-tertiary">
          Expense Receipt
        </div>
      }
    >
      {transaction && (
        <div className="flex flex-col gap-4 pt-1">
          <div>
            <div className="text-lg font-bold text-font leading-snug">
              {transaction.title}
            </div>
            <div className="text-2xl font-extrabold text-font mt-1 tabular-nums">
              -{formatCurrency(transaction.amount)}
            </div>
          </div>

          <Divider className="my-0 border-border" />

          <div className="flex flex-col gap-3 text-sm">
            <div className="flex items-center justify-between gap-4">
              <div className="text-font-secondary">Category</div>
              <CategoryCell categoryId={transaction.categoryId} />
            </div>

            <div className="flex items-center justify-between gap-4">
              <div className="text-font-secondary">Payment Method</div>
              <MethodCell method={transaction.method} />
            </div>

            <div className="flex items-center justify-between gap-4">
              <div className="text-font-secondary">Date</div>
              <div className="text-[11px] sm:text-xs lg:text-sm text-font-secondary tabular-nums whitespace-nowrap">
                {formatDateYYYYMMDD(transaction.date)}
              </div>
            </div>
          </div>

          <div className="flex flex-col gap-1.5">
            <div className="text-xs text-font-secondary">Notes</div>
            <div className="p-3 rounded-xl border border-border bg-modal-input text-sm text-font-secondary">
              {transaction.notes || 'No notes recorded.'}
            </div>
          </div>

          <div className="flex items-center justify-end gap-2 pt-1">
            {onEdit && (
              <Button
                type="default"
                shape="round"
                onClick={() => onEdit(transaction)}
                className="border-border text-font cursor-pointer"
              >
                Edit Entry
              </Button>
            )}
            <Button
              type="primary"
              shape="round"
              onClick={onClose}
              className="bg-primary hover:bg-primary-hover text-on-brand border-none font-semibold cursor-pointer"
            >
              Done
            </Button>
          </div>
        </div>
      )}
    </Modal>
  );
};

export default TransactionReceiptModal;
