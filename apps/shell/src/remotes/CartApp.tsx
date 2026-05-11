import React, { lazy, Suspense, useState, useCallback } from 'react';
import { ErrorBoundary, RemoteErrorFallback, RemoteLoadingFallback } from '@mfe/ui';

const CartRoutes = lazy(() =>
  import('cart/CartRoutes').catch(err => {
    console.error('[Shell] Failed to load cart remote:', err);
    throw err;
  })
);

const CartApp: React.FC = () => {
  const [retryKey, setRetryKey] = useState(0);
  const handleRetry = useCallback(() => setRetryKey(k => k + 1), []);

  return (
    <ErrorBoundary
      key={retryKey}
      fallback={<RemoteErrorFallback name="Cart" onRetry={handleRetry} />}
    >
      <Suspense fallback={<RemoteLoadingFallback name="Cart" />}>
        <CartRoutes />
      </Suspense>
    </ErrorBoundary>
  );
};

export default CartApp;
