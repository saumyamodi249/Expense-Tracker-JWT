import React from 'react';
import { Input } from 'antd';
import { FiSearch } from 'react-icons/fi';
import { formatCurrency } from '../Dashboard/utils/CurrencyTrading';
import { useGlobalSearch } from './useGlobalSearch';

export const HeaderSearch: React.FC = () => {
  const {
    searchValue,
    setDropdownOpen,
    showGlobalResults,
    matchedPages,
    matchedCategories,
    matchedTransactions,
    handleSearchChange,
    handleSelectPage,
    handleSelectCategory,
    handleSelectTransaction,
    handlePressEnter,
  } = useGlobalSearch();

  const hasResults =
    matchedPages.length > 0 ||
    matchedCategories.length > 0 ||
    matchedTransactions.length > 0;

  return (
    <div className="relative flex-1 min-w-0 sm:flex-none sm:w-72 md:w-80 lg:w-96">
      <Input
        prefix={<FiSearch className="text-font-secondary mr-1 text-sm" />}
        placeholder="Search dashboard, categories, transactions, profile..."
        value={searchValue}
        onChange={(e) => handleSearchChange(e.target.value)}
        onFocus={() => setDropdownOpen(Boolean(searchValue.trim()))}
        onBlur={() => setTimeout(() => setDropdownOpen(false), 150)}
        onPressEnter={handlePressEnter}
        allowClear
        className="chat-search-input rounded-full bg-background-secondary border-border hover:border-border focus:border-border text-font text-xs py-1.5 px-3 shadow-none"
      />

      {showGlobalResults && (
        <div className="absolute left-0 right-0 top-full mt-2 rounded-2xl border border-border bg-modal-bg shadow-lg p-2 z-50 max-h-80 overflow-y-auto flex flex-col gap-1">
          {!hasResults ? (
            <div className="px-3 py-4 text-center text-xs text-font-tertiary">
              No matching pages, categories, or transactions
            </div>
          ) : (
            <>
              {matchedPages.length > 0 && (
                <div>
                  <div className="px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wider text-font-tertiary">
                    Pages
                  </div>
                  {matchedPages.map((page) => (
                    <div
                      key={page.path}
                      onMouseDown={() => handleSelectPage(page.path)}
                      className="flex items-center justify-between gap-2 px-2.5 py-2 rounded-xl hover:bg-background-secondary cursor-pointer text-xs"
                    >
                      <div className="font-medium text-font truncate">{page.label}</div>
                      <div className="text-font-secondary truncate shrink-0">
                        {page.subtitle}
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {matchedCategories.length > 0 && (
                <div>
                  <div className="px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wider text-font-tertiary">
                    Categories
                  </div>
                  {matchedCategories.map((cat) => (
                    <div
                      key={cat.id}
                      onMouseDown={() => handleSelectCategory(cat.id)}
                      className="flex items-center justify-between gap-2 px-2.5 py-2 rounded-xl hover:bg-background-secondary cursor-pointer text-xs"
                    >
                      <div className="font-medium text-font truncate">{cat.name}</div>
                      <div className="text-font-secondary tabular-nums shrink-0">
                        {formatCurrency(cat.spent)}
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {matchedTransactions.length > 0 && (
                <div>
                  <div className="px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wider text-font-tertiary">
                    Transactions ({matchedTransactions.length})
                  </div>
                  {matchedTransactions.map((tx) => (
                    <div
                      key={tx.id}
                      onMouseDown={handleSelectTransaction}
                      className="flex items-center justify-between gap-2 px-2.5 py-2 rounded-xl hover:bg-background-secondary cursor-pointer text-xs"
                    >
                      <div className="min-w-0">
                        <div className="font-medium text-font truncate">
                          {tx.note || tx.categoryName || 'Transaction'}
                        </div>
                        {tx.categoryName && (
                          <div className="text-[11px] text-font-tertiary truncate">
                            {tx.categoryName}
                          </div>
                        )}
                      </div>
                      <div className="text-font-secondary tabular-nums shrink-0">
                        {formatCurrency(tx.amount)}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </>
          )}
        </div>
      )}
    </div>
  );
};

export default HeaderSearch;
