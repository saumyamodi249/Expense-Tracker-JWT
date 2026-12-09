import React from 'react';
import { Form, Input } from 'antd';

export const TitleField: React.FC = () => {
  return (
    <Form.Item
      name="title"
      label={
        <div className="text-xs font-semibold text-font-secondary">Title</div>
      }
      rules={[{ required: true, message: 'Please enter a title' }]}
      className="mb-3"
    >
      <Input
        placeholder="e.g. Grocery run, Coffee..."
        className="rounded-xl bg-modal-input border-border text-font"
      />
    </Form.Item>
  );
};

export default TitleField;
