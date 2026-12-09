import React from 'react';
import type { AccountProps } from '../../../../types/profiletypes';
import CurrencyTimezoneSelect from './CurrencyTimezoneSelect';

const RegionalPreferencesCard: React.FC<AccountProps> = ({
  values,
  onChange,
}) => (
  <div className="compact-profile-card min-w-0 rounded-2xl border border-border bg-modal-bg p-3.5 sm:p-5 lg:p-6">
    <div>
      <div className="text-base sm:text-lg lg:text-xl font-bold text-font">
        Currency &amp; Regional preferences
      </div>
      <div className="mb-3 lg:mb-5 text-[11px] lg:text-xs text-font/60">
        Sets how amounts and times appear.
      </div>
    </div>
    <CurrencyTimezoneSelect values={values} onChange={onChange} />
  </div>
);

export default RegionalPreferencesCard;
