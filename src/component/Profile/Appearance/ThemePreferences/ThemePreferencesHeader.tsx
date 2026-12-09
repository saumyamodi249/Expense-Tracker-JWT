import React from 'react';
import { FiMonitor, FiMoon, FiSun } from 'react-icons/fi';
import type { ThemePreferencesHeaderProps } from '../../../../types/profiletypes';

const ThemePreferencesHeader: React.FC<ThemePreferencesHeaderProps> = ({
  value,
}) => {
  const ActiveIcon =
    value === 'dark' ? FiMoon : value === 'system' ? FiMonitor : FiSun;

  return (
    <>
      <div className="flex items-center gap-2 mb-1">
        <ActiveIcon className="text-primary text-xl" />
        <div className="text-xl font-bold text-font tracking-tight">
          Theme preferences
        </div>
      </div>
      <div className="text-xs text-font-secondary mb-4">
        Choose your preferred appearance across the workspace.
      </div>
    </>
  );
};

export default ThemePreferencesHeader;
