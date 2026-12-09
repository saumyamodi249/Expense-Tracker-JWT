import React from 'react';
import useProfileStore from '../../../store/useProfileStore';
import Verification from './Verification';

const Identification: React.FC = () => {
  const { firstName, lastName, username, email } = useProfileStore(
    (s) => s.account
  );
  const name =
    (username || '').trim() ||
    `${firstName || ''} ${lastName || ''}`.trim() ||
    'User';

  return (
    <div className="min-w-0 flex-1">
      <div className="flex flex-wrap items-center gap-2 min-w-0">
        <div className="truncate min-w-0 max-w-full text-base sm:text-xl font-extrabold text-font">
          {name}
        </div>
        <Verification />
      </div>
      <div className="truncate text-xs sm:text-sm text-font/60">{email || ''}</div>
    </div>
  );
};

export default Identification;
