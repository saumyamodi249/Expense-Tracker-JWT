import { useNavigate, useParams } from 'react-router-dom';
import type { ProfileTabKey } from '../../../types/profiletypes';

const TABS: { key: ProfileTabKey; label: string }[] = [
  { key: 'account', label: 'Account' },
  { key: 'appearance', label: 'Appearance' },
];

export function useProfileTabs() {
  const { tab } = useParams<{ tab?: string }>();
  const navigate = useNavigate();

  const activeTab: ProfileTabKey =
    tab === 'appearance' ? 'appearance' : 'account';

  const onTabChange = (nextTab: ProfileTabKey) => {
    navigate(`/profile/${nextTab}`);
  };

  return { tabs: TABS, activeTab, onTabChange };
}
