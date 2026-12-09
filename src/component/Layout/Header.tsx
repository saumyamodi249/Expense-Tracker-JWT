// src/component/Layout/Header.tsx
import React from 'react';
import { Avatar, Tooltip } from 'antd';
import { useNavigate } from 'react-router-dom';
import ThemeSwitcher from '../../themeProvider/ThemeSwitcher';
import useProfileStore from '../../store/useProfileStore';
import { useAuthStore } from '../../store/useAuthStore';
import { getInitials } from '../Profile/utils/profileCalculations';
import HeaderSearch from './HeaderSearch';
import HeaderCurrencyMenu from './HeaderCurrencyMenu';

export const Header: React.FC = () => {
  const navigate = useNavigate();
  const account = useProfileStore((state) => state.account);
  const user = useAuthStore((state) => state.user);

  const userFirst =
    account.firstName ||
    user?.firstName ||
    (account.fullName ? account.fullName.split(' ')[0] : user?.fullName ? user.fullName.split(' ')[0] : '');
  const userLast =
    account.lastName ||
    user?.lastName ||
    (account.fullName
      ? account.fullName.split(' ').slice(1).join(' ')
      : user?.fullName
        ? user.fullName.split(' ').slice(1).join(' ')
        : '');
  const displayUsername = (account.username || user?.username || '').trim();
  const initial = displayUsername
    ? getInitials(displayUsername)
    : getInitials(userFirst, userLast);

  return (
    <header className="h-16 pl-3 pr-4 sm:pl-5 sm:pr-8 lg:px-8 border-b border-border bg-sidebar flex items-center justify-between gap-3 sticky top-0 z-40 shrink-0">
      <div className="flex items-center gap-2.5 sm:gap-3 min-w-0 flex-1 sm:flex-initial">
        <img
          src="/money-management.png"
          alt="Expense Tracker"
          onClick={() => navigate('/dashboard')}
          className="w-11 h-11 sm:w-12 sm:h-12 object-contain shrink-0 lg:hidden cursor-pointer"
        />
        <HeaderSearch />
      </div>

      <div className="flex items-center gap-1.5 sm:gap-2.5 lg:gap-3 shrink-0">
        <HeaderCurrencyMenu />
        <ThemeSwitcher />

        <Tooltip title="View Profile">
          <Avatar
            size={36}
            src={account.avatarUrl || undefined}
            onClick={() => navigate('/profile')}
            className="theme-avatar h-8 w-8 sm:h-9 sm:w-9 lg:h-10 lg:w-10 shrink-0 select-none cursor-pointer"
          >
            {initial}
          </Avatar>
        </Tooltip>
      </div>
    </header>
  );
};

export default Header;
