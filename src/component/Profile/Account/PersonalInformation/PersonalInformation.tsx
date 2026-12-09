import React from 'react';
import type { AccountProps } from '../../../../types/profiletypes';
import PersonalInformationForm from './PersonalInformationForm';

const PersonalInformation: React.FC<AccountProps> = ({ values, onChange }) => (
  <div className="compact-profile-card rounded-2xl border border-border bg-modal-bg p-3.5 sm:p-5 lg:p-6">
    <div>
      <div className="text-base sm:text-lg lg:text-xl font-bold text-font">Personal information</div>
      <div className="mb-3 lg:mb-5 text-[11px] lg:text-xs text-font/60">
        Your name and contact details.
      </div>
    </div>
    <PersonalInformationForm values={values} onChange={onChange} />
  </div>
);

export default PersonalInformation;
