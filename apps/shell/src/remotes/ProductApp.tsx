import React, { lazy, Suspense, useState, useCallback } from 'react';
import { ErrorBoundary, RemoteErrorFallback, RemoteLoadingFallback } from '@mfe/ui';

const ProductRoutes = lazy(() =>
  import('product/ProductRoutes').catch(err => {
    console.error('[Shell] Failed to load product remote:', err);
    throw err;
  })
);

const ProductApp: React.FC = () => {
  const [retryKey, setRetryKey] = useState(0);
  const handleRetry = useCallback(() => setRetryKey(k => k + 1), []);

  return (
    <ErrorBoundary
      key={retryKey}
      fallback={<RemoteErrorFallback name="Products" onRetry={handleRetry} />}
    >
      <Suspense fallback={<RemoteLoadingFallback name="Products" />}>
        <ProductRoutes />
      </Suspense>
    </ErrorBoundary>
  );
};

export default ProductApp;
