import React from 'react';
import { Card } from 'antd';
import type { ExpenseCategoryCardProps } from '../../../types/dashboardtypes';
import CategoryDonutChart from './CategoryDonutChart';

export const ExpenseByCategoryCard: React.FC<ExpenseCategoryCardProps> = ({
  data,
  totalExpenses,
}) => (
  <Card className="compact-card rounded-2xl border border-border bg-modal-bg shadow-xs h-full">
    <div className="flex flex-col justify-between gap-3 lg:gap-4">
      <div>
        <div className="text-base sm:text-lg lg:text-xl font-semibold text-font">
          Expense by Category
        </div>
        <div className="text-[11px] lg:text-xs text-font-tertiary mt-0.5">
          Breakdown across active categories
        </div>
      </div>

      <CategoryDonutChart data={data} totalExpenses={totalExpenses} />
    </div>
  </Card>
);

export default ExpenseByCategoryCard;
