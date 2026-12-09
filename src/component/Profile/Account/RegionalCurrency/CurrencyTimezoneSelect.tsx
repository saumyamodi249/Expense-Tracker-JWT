import React from 'react';
import { Select } from 'antd';
import type { AccountProps } from '../../../../types/profiletypes';
import { CURRENCY_OPTIONS, TIMEZONE_OPTIONS } from '../../utils/profileCalculations';

const CurrencyTimezoneSelect: React.FC<AccountProps> = ({
  values,
  onChange,
}) => (
  <div className="grid gap-4 sm:grid-cols-2">
    <div className="min-w-0">
      <div className="mb-1.5 block text-sm font-semibold text-font/60">
        Currency
      </div>
      <Select
        size="large"
        className="w-full min-w-0"
        value={values.currency}
        options={CURRENCY_OPTIONS}
        onChange={(v) => onChange('currency', v)}
      />
    </div>
    <div className="min-w-0">
      <div className="mb-1.5 block text-sm font-semibold text-font/60">
        Timezone
      </div>
      <Select
        size="large"
        className="w-full min-w-0"
        value={values.timezone}
        options={TIMEZONE_OPTIONS}
        onChange={(v) => onChange('timezone', v)}
      />
    </div>
  </div>
);

export default CurrencyTimezoneSelect;
