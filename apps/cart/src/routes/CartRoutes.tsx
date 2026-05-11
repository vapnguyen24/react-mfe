import React, { lazy, Suspense } from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import { LoadingSpinner } from '@mfe/ui';

const CartPage = lazy(() => import('../pages/CartPage'));

interface CartRoutesProps {
  standalone?: boolean;
}

const CartRoutes: React.FC<CartRoutesProps> = ({ standalone = false }) => (
  <Suspense fallback={<LoadingSpinner size="lg" fullPage />}>
    <Routes>
      {standalone ? (
        <>
          <Route path="/cart" element={<CartPage />} />
          <Route path="*" element={<Navigate to="/cart" replace />} />
        </>
      ) : (
        <Route index element={<CartPage />} />
      )}
    </Routes>
  </Suspense>
);

export default CartRoutes;
