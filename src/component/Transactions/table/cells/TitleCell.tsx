import React from 'react';
import type { TitleCellProps } from '../../../../types/transactiontypes';

export const TitleCell: React.FC<TitleCellProps> = ({ title, notes }) => {
  return (
    <div className="flex flex-col gap-0.5 min-w-0">
      <div className="text-[11px] sm:text-xs lg:text-base font-semibold text-font truncate max-w-[75px] sm:max-w-[105px] lg:max-w-[200px] xl:max-w-none">
        {title}
      </div>
      {notes && (
        <div className="text-[10px] sm:text-xs text-font-tertiary truncate max-w-[75px] sm:max-w-[105px] lg:max-w-[200px] xl:max-w-[260px]">
          {notes}
        </div>
      )}
    </div>
  );
};

export default TitleCell;
