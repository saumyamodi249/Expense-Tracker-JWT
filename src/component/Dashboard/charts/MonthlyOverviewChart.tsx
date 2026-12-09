import React from 'react';
import {
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import type {
  ChartTooltipProps,
  MonthlyOverviewChartProps,
} from '../../../types/dashboardtypes';
import { formatCurrency } from '../utils/CurrencyTrading';

const WeeklyTooltip: React.FC<ChartTooltipProps> = ({
  active,
  label,
  payload,
}) => {
  if (!active || !payload || payload.length === 0) return null;

  return (
    <div className="rounded-xl border border-border bg-modal-bg px-3 py-2 shadow-md text-xs">
      {label && <div className="font-semibold text-font">{label}</div>}
      <div className="text-font-secondary tabular-nums">
        {formatCurrency(Number(payload[0]?.value) || 0)}
      </div>
    </div>
  );
};

export const MonthlyOverviewChart: React.FC<MonthlyOverviewChartProps> = ({
  data,
}) => (
  <div className="w-full h-72">
    <ResponsiveContainer width="100%" height="100%">
      <BarChart data={data} margin={{ top: 8, right: 8, left: 8, bottom: 0 }}>
        <CartesianGrid
          strokeDasharray="3 3"
          vertical={false}
          stroke="var(--theme-color-border)"
        />
        <XAxis
          dataKey="week"
          tickLine={false}
          axisLine={false}
          tick={{ fill: 'var(--theme-color-font-secondary)', fontSize: 12 }}
        />
        <YAxis hide />
        <Tooltip
          content={<WeeklyTooltip />}
          cursor={{ fill: 'var(--theme-color-background-secondary)', opacity: 0.5 }}
        />
        <Bar
          dataKey="amount"
          name="Spent"
          fill="var(--theme-color-warning)"
          radius={[8, 8, 0, 0]}
          barSize={44}
        />
      </BarChart>
    </ResponsiveContainer>
  </div>
);

export default MonthlyOverviewChart;
