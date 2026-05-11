import React, { lazy, Suspense } from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import { LoadingSpinner } from '@mfe/ui';

const LoginPage = lazy(() => import('../pages/LoginPage'));
const RegisterPage = lazy(() => import('../pages/RegisterPage'));

interface AuthRoutesProps {
  standalone?: boolean;
}

const AuthRoutes: React.FC<AuthRoutesProps> = ({ standalone = false }) => {
  const basePath = standalone ? '/auth' : '';

  return (
    <Suspense fallback={<LoadingSpinner size="lg" fullPage />}>
      <Routes>
        <Route path={standalone ? '/auth/login' : 'login'} element={<LoginPage />} />
        <Route path={standalone ? '/auth/register' : 'register'} element={<RegisterPage />} />
        <Route
          path={standalone ? '/auth' : '/'}
          element={<Navigate to={`${basePath}/login`} replace />}
        />
        <Route
          path={standalone ? '/auth/*' : '*'}
          element={<Navigate to={`${basePath}/login`} replace />}
        />
        {standalone && (
          <Route path="*" element={<Navigate to="/auth/login" replace />} />
        )}
      </Routes>
    </Suspense>
  );
};

export default AuthRoutes;
