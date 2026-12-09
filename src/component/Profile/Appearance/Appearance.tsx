import React from 'react';
import type { AppearanceProps } from '../../../types/profiletypes';
import AccentColor from './AccentColor/AccentColor';
import DashboardPreview from './DashboardPreview/DashboardPreview';
import ThemePreferences from './ThemePreferences/ThemePreferences';

export const Appearance: React.FC<AppearanceProps> = ({
  values,
  onChange,
}) => (
  <div className="w-full flex flex-col gap-6">
    <ThemePreferences
      value={values.theme}
      onChange={(theme) => onChange('theme', theme)}
    />

    <AccentColor
      value={values.accent}
      onChange={(accent) => onChange('accent', accent)}
    />

    <DashboardPreview />
  </div>
);

export default Appearance;
