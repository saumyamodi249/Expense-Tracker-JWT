import React, { useEffect } from 'react';
import { useUser } from '@clerk/react';
import Path from '../Route/Path';
import { MainLayout } from './Layout/MainLayout';
import { syncProfileUser } from '../store/useProfileStore';
import { syncCategoryUser, useCategoryStore } from '../store/useCategoryStore';
import { initClerkSync } from '../store/clerkSync';

const Main: React.FC = () => {
  const { user } = useUser();

  useEffect(() => {
    if (!user?.id) return;
    syncCategoryUser(user.id);
    syncProfileUser({
      id: user.id,
      firstName: user.firstName,
      lastName: user.lastName,
      fullName: user.fullName,
      username: user.username,
      email: user.primaryEmailAddress?.emailAddress,
      imageUrl: user.hasImage ? user.imageUrl : null,
    });

    const stopSync = initClerkSync(user);
    if (useCategoryStore.getState().categories.length === 0) {
      useCategoryStore.getState().openAddModal();
    }
    return stopSync;
  }, [user]);

  return (
    <MainLayout>
      <Path />
    </MainLayout>
  );
};

export default Main;
