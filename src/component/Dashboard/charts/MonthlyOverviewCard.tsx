import React from 'react';
import { Card } from 'antd';
import type { MonthlyOverviewCardProps } from '../../../types/dashboardtypes';
import MonthlyOverviewChart from './MonthlyOverviewChart';

export const MonthlyOverviewCard: React.FC<MonthlyOverviewCardProps> = ({
  data,
}) => (
  <Card className="compact-card rounded-2xl border border-border bg-modal-bg shadow-xs h-full">
    <div className="flex flex-col gap-3 lg:gap-4">
      <div>
        <div className="text-base sm:text-lg lg:text-xl font-semibold text-font">
          Monthly Overview
        </div>
        <div className="text-[11px] lg:text-xs text-font-tertiary mt-0.5">
          Spending by week
        </div>
      </div>

      <MonthlyOverviewChart data={data} />
    </div>
  </Card>
);

export default MonthlyOverviewCard;
