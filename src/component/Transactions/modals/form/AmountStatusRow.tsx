import React from 'react';
import { Form, InputNumber } from 'antd';
import useProfileStore from '../../../../store/useProfileStore';
import { getCurrencySymbol } from '../../../Categories/utils/categoryCalculations';

export const AmountStatusRow: React.FC = () => {
  useProfileStore((s) => s.account.currency);
  const symbol = getCurrencySymbol();

  return (
    <Form.Item
      name="amount"
      label={
        <div className="text-xs font-semibold text-font-secondary">
          Amount ({symbol})
        </div>
      }
      rules={[
        { required: true, message: 'Enter an amount' },
        { type: 'number', min: 0.01, message: 'Must be greater than 0' },
      ]}
      className="mb-3"
    >
      <InputNumber
        min={0.01}
        step={0.01}
        precision={2}
        prefix={symbol}
        placeholder="0.00"
        className="w-full rounded-xl bg-modal-input border-border text-font"
      />
    </Form.Item>
  );
};

export default AmountStatusRow;
