import React from 'react';
import { Segmented } from 'antd';
import type { ProfileTabKey } from '../../../types/profiletypes';
import { useProfileTabs } from '../hooks/ProfileTabs';

const ProfileTabs: React.FC = () => {
  const { tabs, activeTab, onTabChange } = useProfileTabs();

  return (
    <Segmented<ProfileTabKey>
      shape="round"
      value={activeTab}
      onChange={(val) => onTabChange(val)}
      options={tabs.map((tab) => ({ label: tab.label, value: tab.key }))}
      className="responsive-segmented border border-border bg-background font-semibold"
    />
  );
};

export default ProfileTabs;
