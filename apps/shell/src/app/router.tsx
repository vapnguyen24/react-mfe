import React, { lazy, Suspense } from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import MainLayout from '../layouts/MainLayout';
import { LoadingSpinner } from '@mfe/ui';

// Eagerly loaded
import HomePage from '../pages/HomePage';

// Lazily loaded remote wrappers
const AuthApp = lazy(() => import('../remotes/AuthApp'));
const ProductApp = lazy(() => import('../remotes/ProductApp'));
const CartApp = lazy(() => import('../remotes/CartApp'));

const AppRouter: React.FC = () => (
  <Routes>
    {/* Auth routes — no shell chrome */}
    <Route
      path="auth/*"
      element={
        <Suspense fallback={<LoadingSpinner fullPage />}>
          <AuthApp />
        </Suspense>
      }
    />

    {/* Main shell with navbar + layout */}
    <Route element={<MainLayout />}>
      <Route index element={<HomePage />} />

      <Route
        path="products/*"
        element={
          <Suspense fallback={<LoadingSpinner size="lg" />}>
            <ProductApp />
          </Suspense>
        }
      />

      <Route
        path="cart/*"
        element={
          <Suspense fallback={<LoadingSpinner size="lg" />}>
            <CartApp />
          </Suspense>
        }
      />

      <Route path="*" element={<Navigate to="/" replace />} />
    </Route>
  </Routes>
);

export default AppRouter;
