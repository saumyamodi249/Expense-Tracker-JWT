import React, { useEffect } from 'react';
import { Navigate, useParams } from 'react-router-dom';
import { useShallow } from 'zustand/react/shallow';
import { useCategoryStore } from '../../../store/useCategoryStore';
import useProfileStore from '../../../store/useProfileStore';
import { setThemePreference } from '../../../themeProvider/theme';
import type {
  AccountFormValues,
  AccountSettings,
  AppearanceSettings,
} from '../../../types/profiletypes';
import Account from '../Account/Account';
import Appearance from '../Appearance/Appearance';
import ProfileDescription from '../header/ProfileDescription';
import BannerCard from '../banner/BannerCard';

const toFormValues = (account: AccountSettings): AccountFormValues => ({
  firstName: account.firstName || '',
  lastName: account.lastName || '',
  username: account.username || '',
  email: account.email || '',
  age: account.age != null ? String(account.age) : '',
  dateOfBirth: account.dateOfBirth || '',
  currency: account.currency || 'USD',
  timezone: account.timezone || 'GMT+05:30',
});

const ProfilePage: React.FC = () => {
  const { tab } = useParams<{ tab?: string }>();
  const {
    account,
    appearance,
    activeTab: savedActiveTab,
    updateAccount,
    updateAppearance,
    setActiveTab,
  } = useProfileStore(
    useShallow((s) => ({
      account: s.account,
      appearance: s.appearance,
      activeTab: s.activeTab,
      updateAccount: s.updateAccount,
      updateAppearance: s.updateAppearance,
      setActiveTab: s.setActiveTab,
    }))
  );
  const convertAllAmounts = useCategoryStore((s) => s.convertAllAmounts);

  useEffect(() => {
    if ((tab === 'account' || tab === 'appearance') && tab !== savedActiveTab) {
      setActiveTab(tab);
    }
  }, [tab, savedActiveTab, setActiveTab]);

  const handleAccountChange = <K extends keyof AccountFormValues>(
    key: K,
    value: AccountFormValues[K]
  ) => {
    if (key === 'age') return updateAccount({ age: value ? Number(value) : null });
    if (key === 'dateOfBirth') return updateAccount({ dateOfBirth: value || null });
    if (key === 'currency') {
      const prev = account.currency || 'USD';
      const next = String(value);
      if (prev !== next) convertAllAmounts(prev, next);
      return updateAccount({ currency: next });
    }
    updateAccount({ [key]: value });
  };

  const handleAppearanceChange = <K extends keyof AppearanceSettings>(
    key: K,
    value: AppearanceSettings[K]
  ) => {
    updateAppearance({ [key]: value });
    if (key === 'theme') setThemePreference(value as AppearanceSettings['theme']);
  };

  if (tab && tab !== 'account' && tab !== 'appearance') {
    return <Navigate to={`/profile/${savedActiveTab}`} replace />;
  }

  return (
    <div className="flex flex-col gap-6 w-full pb-12 font-sans">
      <ProfileDescription />
      <BannerCard />
      <div className="w-full">
        {tab === 'appearance' ? (
          <Appearance values={appearance} onChange={handleAppearanceChange} />
        ) : (
          <Account values={toFormValues(account)} onChange={handleAccountChange} />
        )}
      </div>
    </div>
  );
};

export default ProfilePage;
