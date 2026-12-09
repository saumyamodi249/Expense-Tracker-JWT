import React from 'react';
import { Button } from 'antd';
import { FiDownload, FiPlus } from 'react-icons/fi';
import type { HeroQuickActionsProps } from '../../../types/dashboardtypes';

const BalanceExport: React.FC<HeroQuickActionsProps> = ({
  onAddTransaction,
  onExport,
}) => (
  <div className="flex flex-wrap items-center gap-2 lg:gap-3">
    <Button
      icon={<FiPlus />}
      onClick={onAddTransaction}
      className="rounded-full h-auto px-3 py-1.5 lg:px-4 lg:py-2 text-xs lg:text-sm font-medium bg-on-brand text-primary hover:bg-on-brand/90 border-0 shadow-sm"
    >
      Add Transaction
    </Button>

    <Button
      icon={<FiDownload />}
      onClick={onExport}
      className="rounded-full h-auto px-3 py-1.5 lg:px-4 lg:py-2 text-xs lg:text-sm font-medium bg-on-brand/15 text-on-brand border border-on-brand/25 hover:bg-on-brand/25 shadow-none"
    >
      Export
    </Button>
  </div>
);

export default BalanceExport;
