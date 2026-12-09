import React from 'react';
import { Form, Select } from 'antd';

const METHOD_OPTIONS = [
  { label: 'Card', value: 'Card' },
  { label: 'Wallet', value: 'Wallet' },
  { label: 'Bank Transfer', value: 'Bank Transfer' },
  { label: 'Cash', value: 'Cash' },
];

export const PaymentMethodField: React.FC = () => {
  return (
    <Form.Item
      name="method"
      label={
        <div className="text-xs font-semibold text-font-secondary">
          Payment Method
        </div>
      }
      rules={[{ required: true, message: 'Select a payment method' }]}
      className="mb-3"
    >
      <Select options={METHOD_OPTIONS} />
    </Form.Item>
  );
};

export default PaymentMethodField;
