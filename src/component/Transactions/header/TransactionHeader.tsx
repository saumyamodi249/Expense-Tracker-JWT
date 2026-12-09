import React from 'react';
import TransactionNav from './TransactionNav';

export const TransactionHeader: React.FC = () => {
  return (
    <div className="flex flex-col gap-0.5 sm:gap-1">
      <TransactionNav />
      <div className="flex items-start sm:items-center justify-between gap-4 pt-0.5 w-full">
        <div>
          <h1 className="text-lg sm:text-2xl lg:text-3xl font-bold text-font m-0 tracking-tight">
            Transactions
          </h1>
          <p className="text-[11px] sm:text-xs lg:text-sm text-font-secondary mt-0.5 sm:mt-1 mb-0">
            Every movement in and out of your accounts.
          </p>
        </div>
      </div>
    </div>
  );
};

export default TransactionHeader;
