import React from 'react';

export const DashboardHeader: React.FC = () => {
  return (
    <div className="flex flex-col gap-0.5 sm:gap-1 w-full">
      <div className="flex items-center gap-1.5 text-xs text-font-tertiary">
        <div className="cursor-default">Home</div>
        <div>›</div>
        <div className="text-font font-medium">Dashboard</div>
      </div>

      <div className="pt-0.5">
        <h1 className="text-lg sm:text-2xl lg:text-3xl font-bold text-font m-0 tracking-tight">
          Dashboard
        </h1>
        <div className="text-[11px] sm:text-xs lg:text-sm text-font-secondary mt-0.5 sm:mt-1">
          Your financial overview at a glance.
        </div>
      </div>
    </div>
  );
};

export default DashboardHeader;
