export interface Expense {
  id: string;
  title: string;
  category: string;
  amount: number;
  date: string;
  method?: string;
  notes?: string;
}

export interface DashboardTotals {
  totalBudget: number;
  totalExpenses: number;
  savings: number;
  budgetChangePercent: number;
  expensesChangePercent: number;
  savingsChangePercent: number;
}

export interface StateCardItem {
  id: 'budget' | 'expenses' | 'savings' | string;
  title: string;
  value: number;
  trend?: number;
  subtitle?: string;
}

export interface HeroBalanceInfoProps {
  savings: number;
}

export interface HeroQuickActionsProps {
  onAddTransaction?: () => void;
  onExport?: () => void;
}

export type IncomeExpenseView = 'bar' | 'trend';

export interface MonthlyCashFlowPoint {
  month: string;
  income: number;
  expense: number;
  savings: number;
}

export interface CategoryExpenseSlice {
  id: string;
  name: string;
  value: number;
  percent: number;
  color: string;
}

export interface IncomeExpenseChartProps {
  data: MonthlyCashFlowPoint[];
  view: IncomeExpenseView;
}

export interface IncomeExpenseCardProps {
  data: MonthlyCashFlowPoint[];
}

export interface CategoryDonutChartProps {
  data: CategoryExpenseSlice[];
  totalExpenses: number;
}

export interface ExpenseCategoryCardProps {
  data: CategoryExpenseSlice[];
  totalExpenses: number;
}

export interface ChartTooltipProps {
  active?: boolean;
  label?: string;
  payload?: ReadonlyArray<{
    name?: string;
    value?: number;
  }>;
}

export interface DonutTooltipProps {
  active?: boolean;
  payload?: ReadonlyArray<{
    name?: string;
    value?: number;
  }>;
}

export interface WeeklySpendingPoint {
  week: string;
  amount: number;
}

export interface MonthlyOverviewChartProps {
  data: WeeklySpendingPoint[];
}

export type MonthlyOverviewCardProps = MonthlyOverviewChartProps;
