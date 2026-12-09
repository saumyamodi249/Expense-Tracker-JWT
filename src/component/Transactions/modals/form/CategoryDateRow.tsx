import React from 'react';
import { DatePicker, Form, Select } from 'antd';
import dayjs from 'dayjs';
import { useCategoryStore } from '../../../../store/useCategoryStore';
import PaymentMethodField from './PaymentMethodField';

export const CategoryDateRow: React.FC = () => {
  const categories = useCategoryStore((s) => s.categories);

  return (
    <div className="flex flex-col">
      <div className="grid grid-cols-2 gap-2.5 sm:gap-3">
        <Form.Item
          name="categoryId"
          label={
            <div className="text-xs font-semibold text-font-secondary">
              Category
            </div>
          }
          rules={[{ required: true, message: 'Select a category' }]}
          className="mb-2.5"
        >
          <Select
            placeholder="Select category"
            options={categories.map((c) => ({ label: c.name, value: c.id }))}
          />
        </Form.Item>

        <PaymentMethodField />
      </div>

      <Form.Item
        name="date"
        label={
          <div className="text-xs font-semibold text-font-secondary">Date</div>
        }
        rules={[{ required: true, message: 'Select a date' }]}
        getValueProps={(value) => ({ value: value ? dayjs(value) : null })}
        normalize={(value) => (value ? value.format('YYYY-MM-DD') : '')}
        className="mb-3"
      >
        <DatePicker
          size="large"
          className="w-full"
          placeholder="Select date"
        />
      </Form.Item>
    </div>
  );
};

export default CategoryDateRow;
