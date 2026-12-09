// src/component/Layout/MainLayout.tsx
import React from 'react';
import { Layout } from 'antd';
import { Sidebar } from './Sidebar';
import { Header } from './Header';
import { Bottom } from './Bottom';

const { Content } = Layout;

interface MainLayoutProps {
  children: React.ReactNode;
}

export const MainLayout: React.FC<MainLayoutProps> = ({ children }) => {
  return (
    <Layout className="min-h-screen h-screen w-full bg-background text-font flex flex-row overflow-hidden">
      {/* 1. Left Sidebar Navigation */}
      <Sidebar />

      {/* 2. Main Viewport Area */}
      <Content className="bg-background flex-1 h-screen flex flex-col overflow-hidden">
        {/* Top Navigation Header */}
        <Header />

        {/* Page Content Detail */}
        <main className="flex-1 overflow-y-auto overflow-x-hidden p-3 sm:p-5 lg:p-8">
          {children}
        </main>

        {/* Bottom Navigation for Mobile & Tablet */}
        <Bottom />
      </Content>
    </Layout>
  );
};

export default MainLayout;
