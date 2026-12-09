import React from 'react';
import { Empty } from 'antd';
import { Cell, Pie, PieChart, ResponsiveContainer, Tooltip } from 'recharts';
import type {
  CategoryDonutChartProps,
  DonutTooltipProps,
} from '../../../types/dashboardtypes';
import { formatCurrency } from '../utils/CurrencyTrading';

const DonutTooltip: React.FC<DonutTooltipProps> = ({ active, payload }) => {
  if (!active || !payload || payload.length === 0) return null;

  const entry = payload[0];

  return (
    <div className="rounded-xl border border-border bg-modal-bg px-3 py-2 shadow-md text-xs">
      <div className="font-semibold text-font">{entry.name}</div>
      <div className="text-font-secondary tabular-nums">
        {formatCurrency(Number(entry.value) || 0)}
      </div>
    </div>
  );
};

export const CategoryDonutChart: React.FC<CategoryDonutChartProps> = ({
  data,
  totalExpenses,
}) => {
  if (data.length === 0) {
    return (
      <div className="h-64 flex items-center justify-center">
        <Empty
          image={Empty.PRESENTED_IMAGE_SIMPLE}
          description="No category expenses recorded yet."
        />
      </div>
    );
  }

  return (
    <div className="flex flex-col sm:flex-row items-center gap-6 min-h-72">
      <div className="relative w-52 h-52 shrink-0">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={data}
              dataKey="value"
              nameKey="name"
              innerRadius={60}
              outerRadius={86}
              paddingAngle={3}
              stroke="none"
            >
              {data.map((entry) => (
                <Cell key={entry.id} className={`cat-${entry.color}`} fill="currentColor" />
              ))}
            </Pie>
            <Tooltip content={<DonutTooltip />} />
          </PieChart>
        </ResponsiveContainer>

        <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center text-center">
          <div className="text-[11px] text-font-tertiary">Total Spent</div>
          <div className="text-sm font-bold text-font tabular-nums">
            {formatCurrency(totalExpenses)}
          </div>
        </div>
      </div>

      <div className="w-full flex-1 flex flex-col gap-2.5 max-h-72 overflow-y-auto">
        {data.map((item) => (
          <div
            key={item.id}
            className="flex items-center justify-between gap-3 text-sm"
          >
            <div className="flex items-center gap-2.5 min-w-0">
              <svg className={`w-2.5 h-2.5 shrink-0 cat-${item.color}`} viewBox="0 0 10 10">
                <circle cx="5" cy="5" r="5" fill="currentColor" />
              </svg>
              <div className="text-font truncate">{item.name}</div>
            </div>

            <div className="flex items-center gap-2 shrink-0 tabular-nums">
              <div className="font-semibold text-font">
                {formatCurrency(item.value)}
              </div>
              <div className="text-xs text-font-tertiary w-9 text-right">
                {item.percent}%
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default CategoryDonutChart;
