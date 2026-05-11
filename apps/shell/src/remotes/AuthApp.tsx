import React, { lazy, Suspense, useState, useCallback } from 'react';
import { ErrorBoundary, RemoteErrorFallback, RemoteLoadingFallback } from '@mfe/ui';

const AuthRoutes = lazy(() =>
  import('auth/AuthRoutes').catch(err => {
    console.error('[Shell] Failed to load auth remote:', err);
    throw err;
  })
);

const AuthApp: React.FC = () => {
  const [retryKey, setRetryKey] = useState(0);
  const handleRetry = useCallback(() => setRetryKey(k => k + 1), []);

  return (
    <ErrorBoundary
      key={retryKey}
      fallback={<RemoteErrorFallback name="Auth" onRetry={handleRetry} />}
    >
      <Suspense fallback={<RemoteLoadingFallback name="Auth" />}>
        <AuthRoutes />
      </Suspense>
    </ErrorBoundary>
  );
};

export default AuthApp;
