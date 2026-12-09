import React from 'react';
import { useParams } from 'react-router-dom';
import Logout from '../../../auth/Logout';
import type { ProfileTabKey } from '../../../types/profiletypes';
import ProfileNav from './ProfileNav';

const tabTitles: Record<
  ProfileTabKey,
  { title: string; subtitle: string }
> = {
  account: {
    title: 'Account',
    subtitle: 'Manage your profile details and how the app looks.',
  },
  appearance: {
    title: 'Appearance',
    subtitle: 'Manage your profile details and how the app looks.',
  },
};

export const ProfileDescription: React.FC = () => {
  const { tab } = useParams<{ tab?: string }>();

  const activeTab: ProfileTabKey =
    tab === 'appearance' ? 'appearance' : 'account';
  const currentInfo = tabTitles[activeTab] || tabTitles.account;

  return (
    <div className="flex flex-col gap-0.5 sm:gap-1 w-full">
      <ProfileNav />

      <div className="flex items-center justify-between gap-3 pt-0.5 w-full">
        <div className="min-w-0">
          <h1 className="text-lg sm:text-2xl lg:text-3xl font-bold text-font m-0 tracking-tight">
            {currentInfo.title}
          </h1>
          <div className="text-[11px] sm:text-xs lg:text-sm text-font-secondary mt-0.5 sm:mt-1">
            {currentInfo.subtitle}
          </div>
        </div>

        <div className="lg:hidden shrink-0">
          <Logout className="w-auto px-3 py-1.5 rounded-full border border-border bg-sidebar text-xs font-semibold gap-1.5 text-red-500 hover:bg-red-500/10" />
        </div>
      </div>
    </div>
  );
};

export default ProfileDescription;
