import React from 'react';
import type { ProfileCompletenessProps } from '../../../../types/profiletypes';
import { calcProfileCompleteness } from '../../utils/profileCalculations';
import ProfileCompletionList from './ProfileCompletionList';
import ProfileProgressChart from './ProfileProgressChart';

const ProfileCompleteness: React.FC<ProfileCompletenessProps> = ({
  values,
}) => {
  const { items, percent, statusText } = calcProfileCompleteness(values);

  return (
    <div className="flex h-full flex-col rounded-2xl border border-border bg-modal-bg p-3.5 sm:p-4 lg:p-5">
      <div className="mb-2.5 lg:mb-3 border-b border-border/60 pb-2 lg:pb-2.5">
        <div className="text-base sm:text-lg xl:text-xl font-bold text-font">
          Profile completeness
        </div>
        <div className="mt-0.5 text-[11px] lg:text-xs text-font/60">{statusText}</div>
      </div>
      <div className="flex flex-1 flex-col justify-between gap-3 sm:flex-row sm:items-center sm:gap-6 lg:flex-col lg:items-stretch lg:justify-between lg:gap-4">
        <ProfileProgressChart percent={percent} />
        <ProfileCompletionList items={items} />
      </div>
    </div>
  );
};

export default ProfileCompleteness;
