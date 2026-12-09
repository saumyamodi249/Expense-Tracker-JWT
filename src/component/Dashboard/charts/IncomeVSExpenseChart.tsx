import React from 'react';
import {
  Bar,
  BarChart,
  CartesianGrid,
  Line,
  LineChart,
  ReferenceLine,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import type {
  ChartTooltipProps,
  IncomeExpenseChartProps,
} from '../../../types/dashboardtypes';
import { formatCurrency } from '../utils/CurrencyTrading';

const AXIS_TICK = { fill: 'var(--theme-color-font-secondary)', fontSize: 12 };
const STICKY_MARGIN = { top: 8, right: 0, left: 0, bottom: 0 };
const PLOT_MARGIN = { top: 8, right: 12, left: 0, bottom: 0 };

const CashFlowTooltip: React.FC<ChartTooltipProps> = ({
  active,
  label,
  payload,
}) => {
  if (!active || !payload || payload.length === 0) return null;

  return (
    <div className="rounded-xl border border-border bg-modal-bg px-3 py-2 shadow-md text-xs flex flex-col gap-1">
      {label && <div className="font-semibold text-font">{label}</div>}
      {payload.map((entry, index) => (
        <div
          key={index}
          className="flex items-center justify-between gap-4 text-font-secondary"
        >
          <div>{entry.name}</div>
          <div className="font-semibold text-font tabular-nums">
            {formatCurrency(Number(entry.value) || 0)}
          </div>
        </div>
      ))}
    </div>
  );
};

export const IncomeVSExpenseChart: React.FC<IncomeExpenseChartProps> = ({
  data,
  view,
}) => (
  <div className="flex w-full">
    <div className="w-14 shrink-0 h-72">
      <ResponsiveContainer width="100%" height="100%">
        {view === 'bar' ? (
          <BarChart data={data} margin={STICKY_MARGIN}>
            <XAxis dataKey="month" tick={false} axisLine={false} tickLine={false} />
            <YAxis width={52} tickLine={false} axisLine={false} tick={AXIS_TICK} />
            <Bar dataKey="income" fill="transparent" isAnimationActive={false} />
            <Bar dataKey="expense" fill="transparent" isAnimationActive={false} />
          </BarChart>
        ) : (
          <LineChart data={data} margin={STICKY_MARGIN}>
            <XAxis dataKey="month" tick={false} axisLine={false} tickLine={false} />
            <YAxis width={52} tickLine={false} axisLine={false} tick={AXIS_TICK} />
            <Line dataKey="savings" stroke="transparent" dot={false} isAnimationActive={false} />
            <Line dataKey="expense" stroke="transparent" dot={false} isAnimationActive={false} />
          </LineChart>
        )}
      </ResponsiveContainer>
    </div>

    <div className="flex-1 overflow-x-auto">
      <div className="min-w-[200%] h-72">
        <ResponsiveContainer width="100%" height="100%">
          {view === 'bar' ? (
            <BarChart data={data} margin={PLOT_MARGIN}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="var(--theme-color-border)" />
              <XAxis dataKey="month" tickLine={false} axisLine={false} tick={AXIS_TICK} />
              <YAxis hide />
              <Tooltip
                content={<CashFlowTooltip />}
                cursor={{ fill: 'var(--theme-color-background-secondary)', opacity: 0.5 }}
              />
              <Bar dataKey="income" name="Budget" fill="var(--theme-color-success)" radius={[6, 6, 0, 0]} barSize={28} />
              <Bar dataKey="expense" name="Expense" fill="var(--theme-color-error)" radius={[6, 6, 0, 0]} barSize={28} />
            </BarChart>
          ) : (
            <LineChart data={data} margin={PLOT_MARGIN}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="var(--theme-color-border)" />
              <XAxis dataKey="month" tickLine={false} axisLine={false} tick={AXIS_TICK} />
              <YAxis hide />
              <Tooltip content={<CashFlowTooltip />} />
              <ReferenceLine y={0} stroke="var(--theme-color-font-tertiary)" strokeDasharray="3 3" />
              <Line
                type="monotone"
                dataKey="savings"
                name="Net Savings"
                stroke="var(--theme-color-success)"
                strokeWidth={2.5}
                dot={{ r: 3 }}
                activeDot={{ r: 5 }}
              />
              <Line
                type="monotone"
                dataKey="expense"
                name="Expense"
                stroke="var(--theme-color-error)"
                strokeWidth={2}
                dot={{ r: 3 }}
                activeDot={{ r: 5 }}
              />
            </LineChart>
          )}
        </ResponsiveContainer>
      </div>
    </div>
  </div>
);

export default IncomeVSExpenseChart;
