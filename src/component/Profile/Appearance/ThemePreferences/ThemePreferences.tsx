import React from 'react';
import { Card } from 'antd';
import type { ThemePreferencesProps } from '../../../../types/profiletypes';
import ThemePreferencesHeader from './ThemePreferencesHeader';
import ThemeSelector from './ThemeSelector';

const ThemePreferences: React.FC<ThemePreferencesProps> = ({
  value,
  onChange,
}) => (
  <Card className="compact-card rounded-2xl border border-border bg-modal-bg shadow-xs">
    <ThemePreferencesHeader value={value} />
    <ThemeSelector value={value} onChange={onChange} />
  </Card>
);

export default ThemePreferences;
