import React, { useState } from 'react';
import { Button, Dropdown } from 'antd';
import { FiCheck, FiChevronDown } from 'react-icons/fi';
import useProfileStore from '../../store/useProfileStore';
import { useCategoryStore } from '../../store/useCategoryStore';
import Currency from '../Profile/utils/Currency';
import { CURRENCY_OPTIONS } from '../Profile/utils/profileCalculations';

export const HeaderCurrencyMenu: React.FC = () => {
  const [currencyOpen, setCurrencyOpen] = useState(false);
  const account = useProfileStore((s) => s.account);
  const updateAccount = useProfileStore((s) => s.updateAccount);
  const convertAllAmounts = useCategoryStore((state) => state.convertAllAmounts);

  const activeCurrency = Currency.normalizeCurrencyCode(account.currency);
  const currencySymbol = Currency.getCurrencySymbol(activeCurrency);

  const handleCurrencySelect = (key: string) => {
    const nextCurrency = Currency.normalizeCurrencyCode(key);
    setCurrencyOpen(false);
    if (nextCurrency === activeCurrency) return;
    convertAllAmounts(activeCurrency, nextCurrency);
    updateAccount({ currency: nextCurrency });
  };

  return (
    <Dropdown
      trigger={['click']}
      placement="bottomRight"
      open={currencyOpen}
      onOpenChange={setCurrencyOpen}
      popupRender={() => (
        <div className="min-w-[112px] sm:min-w-[132px] lg:min-w-[148px] rounded-xl sm:rounded-2xl border border-border bg-modal-bg p-1 sm:p-1.5 shadow-xl flex flex-col gap-0.5 sm:gap-1">
          {CURRENCY_OPTIONS.map((opt) => {
            const isSelected = opt.value === activeCurrency;
            return (
              <Button
                key={opt.value}
                type="text"
                onClick={() => handleCurrencySelect(opt.value)}
                className={`flex h-7 sm:h-8 lg:h-9 w-full items-center justify-between gap-1.5 sm:gap-2 rounded-lg sm:rounded-xl px-2.5 sm:px-3 text-[11px] sm:text-xs lg:text-sm font-medium border-none shadow-none ${
                  isSelected
                    ? 'bg-primary text-on-brand font-semibold hover:bg-primary-hover hover:text-on-brand'
                    : 'bg-transparent text-font hover:bg-background-secondary hover:text-font'
                }`}
              >
                <span>{opt.label}</span>
                {isSelected && <FiCheck className="shrink-0 text-xs sm:text-sm" />}
              </Button>
            );
          })}
        </div>
      )}
    >
      <Button
        type="default"
        aria-label="Change currency"
        className="inline-flex h-8 w-8 sm:h-9 sm:w-auto lg:h-10 min-w-0 items-center justify-center gap-1 rounded-full border border-border bg-transparent px-0 sm:px-2.5 lg:px-3.5 text-xs sm:text-sm font-semibold text-font hover:bg-background-secondary shadow-none"
      >
        <span className="leading-none">{currencySymbol}</span>
        <span className="hidden sm:inline leading-none">{activeCurrency}</span>
        <FiChevronDown className="hidden lg:inline text-font-secondary text-xs" />
      </Button>
    </Dropdown>
  );
};

export default HeaderCurrencyMenu;
