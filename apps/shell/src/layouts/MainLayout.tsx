import React from 'react';
import { Outlet } from 'react-router-dom';
import Navbar from './Navbar';

const MainLayout: React.FC = () => (
  <div className="min-h-screen flex flex-col bg-surface-secondary">
    <Navbar />
    <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <Outlet />
    </main>
    <footer className="bg-white border-t border-border py-4">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-sm text-slate-400">
        MFE Enterprise · Built with React 19 + Vite + Module Federation
      </div>
    </footer>
  </div>
);

export default MainLayout;
