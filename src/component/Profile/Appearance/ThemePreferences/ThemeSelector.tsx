import React from 'react';
import { Button } from 'antd';
import type { ThemePreferencesProps } from '../../../../types/profiletypes';
import { THEME_OPTIONS } from '../../utils/profileCalculations';

const ThemePreview: React.FC<{
  id: 'light' | 'dark' | 'system';
  previewBg: string;
  barBg: string;
}> = ({ id, previewBg, barBg }) =>
  id === 'system' ? (
    <div className="relative h-11 sm:h-14 lg:h-16 w-full overflow-hidden rounded-lg border border-border bg-neutral-950 p-1.5 sm:p-2">
      <div className="pointer-events-none absolute inset-y-0 -right-4 w-[58%] -skew-x-18 bg-neutral-100" />
      <div className="relative z-10 flex h-full items-stretch gap-2">
        <div className="w-2.5 shrink-0 rounded-sm bg-neutral-700/80" />
        <div className="flex flex-1 flex-col justify-center gap-1.5">
          <div className="h-2 w-1/2 rounded-full bg-primary" />
          <div className="h-1.5 w-full rounded-full bg-neutral-500/35" />
          <div className="h-1.5 w-full rounded-full bg-neutral-500/35" />
        </div>
      </div>
    </div>
  ) : (
    <div
      className={`flex h-11 sm:h-14 lg:h-16 w-full flex-col justify-between overflow-hidden rounded-lg border border-border p-1.5 sm:p-2.5 ${previewBg}`}
    >
      <div className="flex items-center gap-1.5">
        <div className="h-2 w-2 rounded-full bg-primary" />
        <div className="h-1.5 w-10 rounded-full bg-primary" />
      </div>
      <div
        className={`flex h-5 w-full items-center justify-between rounded-md px-2 ${barBg}`}
      >
        <div className="h-1.5 w-6 rounded-full bg-primary/55" />
        <div className="h-1.5 w-2.5 rounded-full bg-success" />
      </div>
    </div>
  );

const ThemeSelector: React.FC<ThemePreferencesProps> = ({
  value,
  onChange,
}) => (
  <div className="grid grid-cols-3 gap-2 sm:gap-3">
    {THEME_OPTIONS.map(({ id, label, previewBg, barBg }) => {
      const isSelected = value === id;
      return (
        <Button
          key={id}
          type="text"
          onClick={() => onChange(id)}
          className={`flex h-auto w-full cursor-pointer flex-col items-stretch gap-2 sm:gap-3 rounded-xl border p-2 sm:p-3 text-left transition-all ${
            isSelected
              ? 'border-primary bg-modal-input shadow-xs ring-1 ring-primary/30'
              : 'border-border bg-transparent hover:border-font-secondary/50'
          }`}
        >
          <ThemePreview id={id} previewBg={previewBg} barBg={barBg} />
          <div className="flex w-full items-center justify-between gap-1 sm:gap-2">
            <div className="text-xs sm:text-sm font-semibold text-font truncate">{label}</div>
            {isSelected && (
              <div className="hidden sm:block rounded-md border border-success/20 bg-success/15 px-2 py-0.5 text-[10px] font-semibold text-success">
                Selected
              </div>
            )}
          </div>
        </Button>
      );
    })}
  </div>
);

export default ThemeSelector;
