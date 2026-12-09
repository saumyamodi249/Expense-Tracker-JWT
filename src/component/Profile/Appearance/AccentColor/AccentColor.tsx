import React from 'react';
import { Card } from 'antd';
import { IoColorPaletteOutline } from 'react-icons/io5';
import type { AccentColorValueProps } from '../../../../types/profiletypes';
import AccentColorPalette from './AccentColorPalette';
import CustomColorPicker from './CustomColorPicker';

const AccentColor: React.FC<AccentColorValueProps> = ({ value, onChange }) => (
  <Card className="compact-card rounded-2xl border border-border bg-modal-bg shadow-xs">
    <div className="mb-3 lg:mb-5">
      <div className="flex items-center gap-2 mb-0.5 lg:mb-1">
        <IoColorPaletteOutline className="text-primary text-lg lg:text-xl" />
        <div className="text-base sm:text-lg lg:text-xl font-bold text-font tracking-tight">
          Accent color
        </div>
      </div>
      <div className="text-[11px] lg:text-xs text-font-secondary">
        Choose your application&apos;s primary color or pick a custom hex.
      </div>
    </div>
    <AccentColorPalette value={value} onChange={onChange} />
    <CustomColorPicker value={value} onChange={onChange} />
  </Card>
);

export default AccentColor;
