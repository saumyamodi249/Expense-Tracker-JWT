import React from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import type { ProfileTabKey } from '../../../types/profiletypes';

export const ProfileNav: React.FC = () => {
  const { tab } = useParams<{ tab?: string }>();
  const navigate = useNavigate();

  const activeTab: ProfileTabKey =
    tab === 'appearance' ? 'appearance' : 'account';

  return (
    <div className="flex items-center gap-1.5 text-xs text-font-tertiary">
      <div
        onClick={() => navigate('/dashboard')}
        className="cursor-pointer hover:text-font transition-colors"
      >
        Home
      </div>
      <div>›</div>
      <div
        onClick={() => navigate('/profile/account')}
        className="cursor-pointer hover:text-font transition-colors"
      >
        Profile
      </div>
      <div>›</div>
      <div className="text-font font-medium capitalize">{activeTab}</div>
    </div>
  );
};

export default ProfileNav;
