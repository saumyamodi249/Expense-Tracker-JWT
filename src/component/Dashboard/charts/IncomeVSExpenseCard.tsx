import React from 'react';
import { Card, Segmented } from 'antd';
import { useDashboardStore } from '../../../store/useDashboardStore';
import type {
  IncomeExpenseCardProps,
  IncomeExpenseView,
} from '../../../types/dashboardtypes';
import IncomeVSExpenseChart from './IncomeVSExpenseChart';

export const IncomeVSExpenseCard: React.FC<IncomeExpenseCardProps> = ({
  data,
}) => {
  const view = useDashboardStore((s) => s.incomeExpenseView);
  const setView = useDashboardStore((s) => s.setIncomeExpenseView);

  return (
    <Card className="compact-card rounded-2xl border border-border bg-modal-bg shadow-xs h-full">
      <div className="flex flex-col gap-3 lg:gap-4">
        <div className="flex flex-wrap items-center justify-between gap-2 lg:gap-3">
          <div>
            <div className="text-base sm:text-lg lg:text-xl font-semibold text-font">
              Income vs Expense
            </div>
            <div className="text-[11px] lg:text-xs text-font-tertiary mt-0.5">
              Monthly cash flow (Jan – Dec)
            </div>
          </div>

          <Segmented
            shape="round"
            value={view}
            onChange={(val) => setView(val as IncomeExpenseView)}
            options={[
              { label: 'Bar View', value: 'bar' },
              { label: 'Savings Trend', value: 'trend' },
            ]}
            className="responsive-segmented border border-border bg-background font-semibold"
          />
        </div>

        <IncomeVSExpenseChart data={data} view={view} />
      </div>
    </Card>
  );
};

export default IncomeVSExpenseCard;
