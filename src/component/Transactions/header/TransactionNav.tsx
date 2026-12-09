import React from 'react';
import { useNavigate } from 'react-router-dom';

export const TransactionNav: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className="flex items-center gap-1.5 text-xs text-font-tertiary">
      <div
        onClick={() => navigate('/dashboard')}
        className="cursor-pointer hover:text-font transition-colors"
      >
        Home
      </div>
      <div>›</div>
      <div className="text-font font-medium">Transactions</div>
    </div>
  );
};

export default TransactionNav;
