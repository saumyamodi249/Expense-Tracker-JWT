import React, { useEffect } from 'react';
import Path from '../Route/Path';
import { MainLayout } from './Layout/MainLayout';
import { syncProfileUser } from '../store/useProfileStore';
import { syncCategoryUser, useCategoryStore } from '../store/useCategoryStore';
import { useAuthStore } from '../store/useAuthStore';

const Main: React.FC = () => {
  const user = useAuthStore((s) => s.user);

  useEffect(() => {
    if (!user?.id) return;
    syncCategoryUser(user.id);
    syncProfileUser({
      id: user.id,
      firstName: user.firstName,
      lastName: user.lastName,
      fullName: user.fullName,
      username: user.username,
      email: user.email,
    });

    if (useCategoryStore.getState().categories.length === 0) {
      useCategoryStore.getState().openAddModal();
    }
  }, [user]);

  return (
    <MainLayout>
      <Path />
    </MainLayout>
  );
};

export default Main;
