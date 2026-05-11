import React, { lazy, Suspense } from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import { LoadingSpinner } from '@mfe/ui';

const ProductListPage = lazy(() => import('../pages/ProductListPage'));
const ProductDetailPage = lazy(() => import('../pages/ProductDetailPage'));

interface ProductRoutesProps {
  standalone?: boolean;
}

const ProductRoutes: React.FC<ProductRoutesProps> = ({ standalone = false }) => (
  <Suspense fallback={<LoadingSpinner size="lg" fullPage />}>
    <Routes>
      {standalone ? (
        <>
          <Route path="/products" element={<ProductListPage />} />
          <Route path="/products/:id" element={<ProductDetailPage />} />
          <Route path="*" element={<Navigate to="/products" replace />} />
        </>
      ) : (
        <>
          <Route index element={<ProductListPage />} />
          <Route path=":id" element={<ProductDetailPage />} />
        </>
      )}
    </Routes>
  </Suspense>
);

export default ProductRoutes;
