import React, { useMemo } from 'react';
import { FiMinus, FiTrendingDown, FiTrendingUp } from 'react-icons/fi';
import { LuCreditCard, LuPiggyBank, LuWallet } from 'react-icons/lu';
import { useCategoryStore } from '../../../store/useCategoryStore';
import useProfileStore from '../../../store/useProfileStore';
import {
  buildStateCards,
  calculateCategoryDashboardTotals,
} from '../utils/BudgetExpensesSaving';
import { formatCurrency, formatTrendPercent } from '../utils/CurrencyTrading';

const CARD_ICONS: Record<
  string,
  { icon: React.ReactNode; badgeClass: string }
> = {
  budget: {
    icon: <LuWallet />,
    badgeClass: 'bg-primary/10 text-primary',
  },
  expenses: {
    icon: <LuCreditCard />,
    badgeClass: 'bg-error/10 text-error',
  },
  savings: {
    icon: <LuPiggyBank />,
    badgeClass: 'bg-success/10 text-success',
  },
};

export const BudgetExpensesSaving: React.FC = () => {
  const categories = useCategoryStore((s) => s.categories);
  const currency = useProfileStore((s) => s.account.currency);

  const items = useMemo(
    () => buildStateCards(calculateCategoryDashboardTotals(categories)),
    [categories]
  );

  return (
    <div className="w-full grid grid-cols-1 sm:grid-cols-3 gap-2.5 sm:gap-3 lg:gap-4">
      {items.map((item) => {
        const iconConfig = CARD_ICONS[item.id] ?? CARD_ICONS.budget;
        const trend = item.trend;
        const trendColorClass =
          trend !== undefined && trend > 0
            ? 'bg-success/10 text-success border border-success/20'
            : trend !== undefined && trend < 0
              ? 'bg-error/10 text-error border border-error/20'
              : 'bg-background-secondary text-font-secondary border border-border';

        return (
          <div
            key={item.id}
            className="rounded-2xl border border-border bg-modal-bg p-3 sm:p-3.5 lg:p-4 flex flex-col justify-between gap-2 lg:gap-3 shadow-xs h-full"
          >
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2 lg:gap-3 min-w-0">
                <div
                  className={`w-7 h-7 lg:w-9 lg:h-9 rounded-full flex items-center justify-center text-sm lg:text-base shrink-0 ${iconConfig.badgeClass}`}
                >
                  {iconConfig.icon}
                </div>
                <div className="text-xs lg:text-sm font-medium text-font-secondary truncate">
                  {item.title}
                </div>
              </div>

              {trend !== undefined && (
                <div
                  className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[11px] font-semibold shrink-0 ${trendColorClass}`}
                >
                  {trend > 0 ? (
                    <FiTrendingUp className="text-xs" />
                  ) : trend < 0 ? (
                    <FiTrendingDown className="text-xs" />
                  ) : (
                    <FiMinus className="text-xs" />
                  )}
                  <div>{formatTrendPercent(trend)}</div>
                </div>
              )}
            </div>

            <div className="text-lg sm:text-xl lg:text-3xl font-bold text-font tracking-tight tabular-nums">
              {formatCurrency(item.value, currency)}
            </div>

            {item.subtitle && (
              <div className="text-[11px] lg:text-xs text-font-tertiary">{item.subtitle}</div>
            )}
          </div>
        );
      })}
    </div>
  );
};

export default BudgetExpensesSaving;
