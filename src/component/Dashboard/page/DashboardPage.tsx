import React from 'react';
import BalanceCard from '../banner/BalanceCard';
import BudgetExpensesSaving from '../banner/BudgetExpensesSaving';
import DashboardCharts from '../charts/DashboardCharts';
import DashboardHeader from '../header/DashboardHeader';

export const DashboardPage: React.FC = () => {
  return (
    <div className="flex flex-col gap-3.5 sm:gap-4 lg:gap-6 w-full pb-2 lg:pb-12 font-sans">
      <DashboardHeader />
      <BalanceCard />
      <BudgetExpensesSaving />
      <DashboardCharts />
    </div>
  );
};

export default DashboardPage;
