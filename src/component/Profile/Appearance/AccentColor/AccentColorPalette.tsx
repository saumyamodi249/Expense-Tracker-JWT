import React from 'react';
import { Button } from 'antd';
import { FiCheck } from 'react-icons/fi';
import { ACCENT_PALETTE } from '../../../../themeProvider/theme';
import type { AccentColorValueProps } from '../../../../types/profiletypes';

const AccentColorPalette: React.FC<AccentColorValueProps> = ({
  value = 'charcoal',
  onChange,
}) => (
  <div className="grid grid-cols-5 sm:grid-cols-10 gap-y-2.5 sm:gap-y-3 lg:gap-y-4 gap-x-1.5 sm:gap-2 lg:gap-3">
    {ACCENT_PALETTE.map(({ id, name }) => {
      const isSelected = value === id;
        return (
          <div key={id} className="flex flex-col items-center gap-1 sm:gap-1.5 lg:gap-2">
            <Button
              type="text"
              shape="circle"
              onClick={() => onChange(id)}
              className={`w-8 h-8 sm:w-9 sm:h-9 lg:w-10 lg:h-10 min-w-0 p-0 flex items-center justify-center transition-transform cursor-pointer border-0 swatch-${id} ${
                isSelected ? 'scale-110 shadow-md' : 'hover:scale-105'
              }`}
            >
              {isSelected && <FiCheck className="text-on-brand text-base lg:text-xl" />}
            </Button>
            <div className="text-[11px] lg:text-xs text-font-secondary">{name}</div>
          </div>
        );
      })}
    </div>
);

export default AccentColorPalette;
