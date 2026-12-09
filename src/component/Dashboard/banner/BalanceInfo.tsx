import React from 'react';
import { useAuthStore } from '../../../store/useAuthStore';
import { useProfileStore } from '../../../store/useProfileStore';
import type { HeroBalanceInfoProps } from '../../../types/dashboardtypes';
import { formatCurrency } from '../utils/CurrencyTrading';

const BalanceInfo: React.FC<HeroBalanceInfoProps> = ({ savings }) => {
  const user = useAuthStore((s) => s.user);
  const account = useProfileStore((s) => s.account);

  const username =
    account.firstName ||
    account.fullName?.split(' ')[0] ||
    user?.firstName ||
    account.username ||
    user?.username ||
    'there';

  return (
    <div className="flex flex-col gap-0.5 lg:gap-1">
      <div className="text-base sm:text-xl lg:text-2xl font-semibold text-on-brand tracking-tight">
        Welcome back, {username}
      </div>

      <div className="text-[10px] lg:text-[11px] uppercase tracking-widest font-semibold text-on-brand/75 mt-0.5 lg:mt-1">
        Net Worth
      </div>

      <div className="text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-on-brand tabular-nums">
        {formatCurrency(savings, account.currency)}
      </div>
    </div>
  );
};

export default BalanceInfo;