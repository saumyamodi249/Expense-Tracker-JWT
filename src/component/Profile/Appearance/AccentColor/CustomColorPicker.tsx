import React from 'react';
import { ColorPicker } from 'antd';
import type { AccentColorValueProps } from '../../../../types/profiletypes';

const CustomColorPicker: React.FC<AccentColorValueProps> = ({
  value = 'charcoal',
  onChange,
}) => {
  const isCustomHex = /^#[0-9a-f]{6}$/i.test(value);

  return (
    <div className="mt-3.5 lg:mt-5 pt-3 lg:pt-4 border-t border-border flex flex-wrap items-center justify-between gap-2 sm:gap-3">
      <div>
        <div className="text-xs sm:text-sm font-semibold text-font">Custom color</div>
        <div className="text-[11px] sm:text-xs text-font-secondary">
          Pick any custom accent hex color.
        </div>
      </div>

      <div className="flex items-center gap-3">
        <ColorPicker
          value={isCustomHex ? value : '#525a68'}
          defaultFormat="hex"
          disabledAlpha
          onChange={(color) => onChange(color.toHexString().toLowerCase())}
        />
        <div className="px-3 py-1.5 rounded-lg border border-border bg-background font-mono text-xs font-semibold text-font uppercase">
          {isCustomHex ? value : `Preset: ${value}`}
        </div>
      </div>
    </div>
  );
};

export default CustomColorPicker;
