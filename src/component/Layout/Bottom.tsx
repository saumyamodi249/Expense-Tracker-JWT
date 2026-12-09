import React from 'react';
import { Button } from 'antd';
import { useLocation, useNavigate } from 'react-router-dom';
import { BiCategoryAlt } from 'react-icons/bi';
import { CgProfile } from 'react-icons/cg';
import { LuArrowLeftRight } from 'react-icons/lu';
import { RxDashboard } from 'react-icons/rx';

interface BottomNavItem {
  route: string;
  label: string;
  path: string;
  icon: React.ComponentType<{ size?: number; className?: string }>;
}

const BOTTOM_NAV_ITEMS: BottomNavItem[] = [
  { route: 'dashboard', label: 'Dashboard', path: '/dashboard', icon: RxDashboard },
  { route: 'transactions', label: 'Transactions', path: '/transactions', icon: LuArrowLeftRight },
  { route: 'categories', label: 'Categories', path: '/categories', icon: BiCategoryAlt },
  { route: 'profile', label: 'Profile', path: '/profile', icon: CgProfile },
];

export const Bottom: React.FC = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const currentPath = location.pathname.toLowerCase();

  const isActive = (route: string) => {
    if (route === 'categories' && (currentPath === '/categories' || currentPath === '/')) {
      return true;
    }
    return currentPath.startsWith(`/${route}`);
  };

  return (
    <nav
      aria-label="Bottom navigation"
      className="lg:hidden w-full border-t border-border bg-sidebar shrink-0 grid grid-cols-4"
    >
      {BOTTOM_NAV_ITEMS.map(({ route, label, path, icon: Icon }) => {
        const active = isActive(route);
        return (
          <Button
            key={route}
            type="text"
            onClick={() => navigate(path)}
            className={`relative flex h-auto flex-col items-center justify-center gap-1 rounded-none bg-transparent py-2.5 px-1 border-none border-t-2 cursor-pointer transition-colors ${
              active
                ? 'border-t-primary text-primary font-semibold'
                : 'border-t-transparent text-font-secondary hover:text-font font-medium'
            }`}
          >
            <div
              className={`absolute top-0 left-0 right-0 h-0.5 transition-opacity ${
                active ? 'bg-primary opacity-100' : 'opacity-0'
              }`}
            />
            <Icon size={18} className="shrink-0" />
            <div className="text-[11px] leading-tight truncate max-w-full">
              {label}
            </div>
          </Button>
        );
      })}
    </nav>
  );
};

export default Bottom;
