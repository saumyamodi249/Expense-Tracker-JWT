import React from 'react';
import type { AccountProps } from '../../../types/profiletypes';
import Personalinformation from './PersonalInformation/PersonalInformation';
import ProfileCompleteness from './ProfileCompleteness/ProfileCompleteness';
import RegionalPreferences from './RegionalCurrency/RegionalPreferences';

const Account: React.FC<AccountProps> = ({ values, onChange }) => (
  <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-stretch">
    <div className="lg:col-span-8 flex flex-col gap-4">
      <Personalinformation values={values} onChange={onChange} />
      <RegionalPreferences values={values} onChange={onChange} />
    </div>

    <div className="lg:col-span-4">
      <ProfileCompleteness values={values} />
    </div>
  </div>
);

export default Account;
