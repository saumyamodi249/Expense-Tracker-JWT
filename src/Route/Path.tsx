// src/Route/Path.tsx
import React, { Suspense, lazy } from 'react';
import { Spin } from 'antd';
import { Routes, Route, Navigate } from 'react-router-dom';
import useProfileStore from '../store/useProfileStore';

const CategoriesPage = lazy(() => import('../component/Categories/page/CategoriesPage'));
const ProfilePage = lazy(() => import('../component/Profile/page/ProfilePage'));
const TransactionsPage = lazy(() => import('../component/Transactions/page/TransactionsPage'));
const DashboardPage = lazy(() => import('../component/Dashboard/page/DashboardPage'));

const RouteFallback: React.FC = () => (
  <div className="flex min-h-[60vh] w-full items-center justify-center bg-background text-font">
    <Spin size="large" />
  </div>
);

const ProfileRedirect: React.FC = () => {
  const activeTab = useProfileStore((s) => s.activeTab);
  return <Navigate to={`/profile/${activeTab}`} replace />;
};

export const Path: React.FC = () => {
  return (
    <Suspense fallback={<RouteFallback />}>
      <Routes>
        <Route path="/" element={<Navigate to="/categories" replace />} />
        <Route path="/categories" element={<CategoriesPage />} />
        <Route path="/profile" element={<ProfileRedirect />} />
        <Route path="/profile/:tab" element={<ProfilePage />} />
        <Route path="/dashboard" element={<DashboardPage />} />
        <Route path="/transactions" element={<TransactionsPage />} />
        <Route path="/signin/*" element={<Navigate to="/categories" replace />} />
        <Route path="/signup/*" element={<Navigate to="/categories" replace />} />
        <Route path="*" element={<Navigate to="/categories" replace />} />
      </Routes>
    </Suspense>
  );
};

export default Path;
