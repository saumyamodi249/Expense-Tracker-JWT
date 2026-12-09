import { useCategoryStore } from '../../../store/useCategoryStore';

export function useCategoryFilterSearch() {
  const categories = useCategoryStore((state) => state.categories);
  const searchQuery = useCategoryStore((state) => state.searchQuery);
  const setSearchQuery = useCategoryStore((state) => state.setSearchQuery);

  const q = searchQuery.toLowerCase().trim();
  const defaultCategories = categories.filter(
    (c) => Boolean(c.isDefault) && (!q || c.name.toLowerCase().includes(q))
  );
  const customCategories = categories.filter(
    (c) => !c.isDefault && (!q || c.name.toLowerCase().includes(q))
  );

  return {
    defaultCategories,
    customCategories,
    searchQuery,
    setSearchQuery,
  };
}

export default useCategoryFilterSearch;
