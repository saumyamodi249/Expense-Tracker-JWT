import React from 'react';
import { LuCheck } from 'react-icons/lu';
import type { ProfileCompletionListProps } from '../../../../types/profiletypes';

const ProfileCompletionList: React.FC<ProfileCompletionListProps> = ({
  items,
}) => (
  <div className="grid w-full sm:flex-1 lg:flex-none gap-1.5">
    {items.map((item) => (
      <div
        key={item.label}
        className={`flex items-center justify-between gap-2.5 rounded-xl border px-2.5 sm:px-3 py-1.5 transition-colors ${
          item.done
            ? 'border-primary/25 bg-primary/10 text-font'
            : 'border-border/70 text-font/60'
        }`}
      >
        <div className="flex items-center gap-2.5">
          <div
            className={`flex h-4 w-4 sm:h-5 sm:w-5 shrink-0 items-center justify-center rounded-full border transition-colors ${
              item.done
                ? 'border-primary bg-primary text-on-brand'
                : 'border-border'
            }`}
          >
            <LuCheck size={11} />
          </div>
          <div className="text-xs sm:text-sm font-medium">
            {item.label}
          </div>
        </div>
        <div
          className={`text-[11px] sm:text-xs font-medium ${
            item.done ? 'text-primary' : 'text-font/40'
          }`}
        >
          {item.done ? 'Done' : 'Pending'}
        </div>
      </div>
    ))}
  </div>
);

export default ProfileCompletionList;
