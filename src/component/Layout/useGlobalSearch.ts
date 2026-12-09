import { useMemo, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { useCategoryStore } from '../../store/useCategoryStore';

const SEARCH_PAGES = [
  {
    label: 'Dashboard',
    subtitle: 'Overview, budget & charts',
    path: '/dashboard',
    keywords: 'dashboard overview budget savings charts analytics summary home',
  },
  {
    label: 'Categories',
    subtitle: 'Manage spending categories',
    path: '/categories',
    keywords: 'categories category budget spending limits',
  },
  {
    label: 'Transactions',
    subtitle: 'Expense history & records',
    path: '/transactions',
    keywords: 'transactions expenses history payments records',
  },
  {
    label: 'Profile · Account',
    subtitle: 'Personal info, currency & timezone',
    path: '/profile/account',
    keywords: 'profile account personal name email age dob currency timezone regional',
  },
  {
    label: 'Profile · Appearance',
    subtitle: 'Theme & accent color settings',
    path: '/profile/appearance',
    keywords: 'profile appearance theme dark light system accent color settings',
  },
];

export function useGlobalSearch() {
  const [searchValue, setSearchValue] = useState('');
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const categories = useCategoryStore((state) => state.categories);
  const transactions = useCategoryStore((state) => state.transactions);
  const setSearchQuery = useCategoryStore((state) => state.setSearchQuery);
  const openDrawer = useCategoryStore((state) => state.openDrawer);
  const navigate = useNavigate();
  const { pathname } = useLocation();

  const trimmed = searchValue.trim().toLowerCase();
  const showGlobalResults = dropdownOpen && trimmed.length > 0;

  const { matchedPages, matchedCategories, matchedTransactions } = useMemo(() => {
    if (!trimmed) {
      return { matchedPages: [], matchedCategories: [], matchedTransactions: [] };
    }

    const categoryNameById = new Map(categories.map((c) => [c.id, c.name]));

    return {
      matchedPages: SEARCH_PAGES.filter(
        (p) =>
          p.label.toLowerCase().includes(trimmed) ||
          p.subtitle.toLowerCase().includes(trimmed) ||
          p.keywords.includes(trimmed)
      ),
      matchedCategories: categories
        .filter((c) => c.name.toLowerCase().includes(trimmed))
        .slice(0, 4),
      matchedTransactions: transactions
        .filter((t) => {
          const noteMatch = (t.note || '').toLowerCase().includes(trimmed);
          const categoryMatch = (categoryNameById.get(t.categoryId) || '')
            .toLowerCase()
            .includes(trimmed);
          return noteMatch || categoryMatch;
        })
        .map((t) => ({
          ...t,
          categoryName: categoryNameById.get(t.categoryId) || '',
        })),
    };
  }, [categories, transactions, trimmed]);

  const handleSearchChange = (val: string) => {
    setSearchValue(val);
    setSearchQuery(val);
    setDropdownOpen(Boolean(val.trim()));
  };

  const handleSelectPage = (path: string) => {
    setDropdownOpen(false);
    navigate(path);
  };

  const handleSelectCategory = (id: string) => {
    setDropdownOpen(false);
    openDrawer(id);
    navigate('/categories');
  };

  const handleSelectTransaction = () => {
    setDropdownOpen(false);
    navigate('/transactions');
  };

  const handlePressEnter = () => {
    if (!trimmed) return;
    if (matchedPages.length > 0) {
      handleSelectPage(matchedPages[0].path);
    } else if (matchedCategories.length > 0) {
      handleSelectCategory(matchedCategories[0].id);
    } else if (matchedTransactions.length > 0) {
      handleSelectTransaction();
    } else if (pathname !== '/categories') {
      setDropdownOpen(false);
      navigate('/categories');
    }
  };

  return {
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
  };
}
