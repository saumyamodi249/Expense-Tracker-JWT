import React from 'react';
import { Button } from 'antd';
import type { TransactionFormActionsProps } from '../../../../types/transactiontypes';

export const TransactionFormActions: React.FC<TransactionFormActionsProps> = ({
  isEditing,
  onCancel,
}) => {
  return (
    <div className="flex items-center justify-end gap-2 pt-2">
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
        shape="round"
        htmlType="submit"
        className="bg-primary hover:bg-primary-hover text-on-brand border-none font-semibold cursor-pointer"
      >
        {isEditing ? 'Save changes' : 'Add transaction'}
      </Button>
    </div>
  );
};

export default TransactionFormActions;
