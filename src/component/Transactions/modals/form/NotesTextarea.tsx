import React from 'react';
import { Form, Input } from 'antd';

export const NotesTextarea: React.FC = () => {
  return (
    <Form.Item
      name="notes"
      label={
        <div className="text-xs font-semibold text-font-secondary">
          Notes (Optional)
        </div>
      }
      className="mb-3"
    >
      <Input.TextArea
        rows={2}
        maxLength={120}
        placeholder="Add any extra details..."
        className="rounded-xl bg-modal-input border-border text-font resize-none"
      />
    </Form.Item>
  );
};

export default NotesTextarea;
