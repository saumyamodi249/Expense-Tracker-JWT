import React from 'react';
import { LuBadgeCheck } from 'react-icons/lu';
import useProfileStore from '../../../store/useProfileStore';
import { calcProfileCompleteness } from '../utils/profileCalculations';

const Verification: React.FC = () => {
  const account = useProfileStore((s) => s.account);
  const isVerified =
    calcProfileCompleteness({
      firstName: account.firstName || '',
      lastName: account.lastName || '',
      email: account.email || '',
      age: account.age != null ? String(account.age) : '',
      dateOfBirth: account.dateOfBirth || '',
    }).percent === 100;

  if (!isVerified) return null;

  return (
    <div className="inline-flex items-center gap-1 rounded-full bg-success/10 px-2 py-0.5 text-xs font-semibold text-success">
      <LuBadgeCheck size={12} />
      <div>Verified</div>
    </div>
  );
};

export default Verification;
