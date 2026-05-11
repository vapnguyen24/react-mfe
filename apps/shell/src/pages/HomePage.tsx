import React from 'react';
import { Link } from 'react-router-dom';
import { Card, CardTitle, CardContent } from '@mfe/ui';
import { useShellAuthStore } from '../store/authStore';
import { useShellCartStore } from '../store/cartStore';
import { formatCurrency } from '@mfe/shared';

const StatCard: React.FC<{
  label: string;
  value: string | number;
  icon: React.ReactNode;
  color: string;
}> = ({ label, value, icon, color }) => (
  <Card>
    <div className="flex items-center gap-4">
      <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${color}`}>{icon}</div>
      <div>
        <p className="text-sm text-slate-500">{label}</p>
        <p className="text-2xl font-bold text-slate-900">{value}</p>
      </div>
    </div>
  </Card>
);

const QuickLink: React.FC<{ to: string; label: string; description: string; icon: React.ReactNode }> = ({
  to, label, description, icon,
}) => (
  <Link to={to}>
    <Card hover className="h-full group">
      <div className="flex items-start gap-4">
        <div className="w-10 h-10 rounded-lg bg-primary-50 text-primary-600 flex items-center justify-center shrink-0 group-hover:bg-primary-100 transition-colors">
          {icon}
        </div>
        <div>
          <CardTitle className="text-base mb-1">{label}</CardTitle>
          <CardContent className="text-sm">{description}</CardContent>
        </div>
      </div>
    </Card>
  </Link>
);

const HomePage: React.FC = () => {
  const { user, isAuthenticated } = useShellAuthStore();
  const { itemCount, total } = useShellCartStore();

  return (
    <div>
      {/* Hero */}
      <div className="mb-10">
        <h1 className="text-3xl font-bold text-slate-900">
          {isAuthenticated ? `Welcome back, ${user?.name?.split(' ')[0]}!` : 'Welcome to MFE Enterprise'}
        </h1>
        <p className="mt-2 text-slate-500">
          A production-grade Micro Frontend demo powered by React 19, Vite Module Federation, and Turborepo.
        </p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 mb-10">
        <StatCard
          label="Auth status"
          value={isAuthenticated ? 'Authenticated' : 'Guest'}
          color={isAuthenticated ? 'bg-green-50 text-green-600' : 'bg-slate-100 text-slate-500'}
          icon={
            <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                d="M5.121 17.804A13.937 13.937 0 0112 16c2.5 0 4.847.655 6.879 1.804M15 10a3 3 0 11-6 0 3 3 0 016 0zm6 2a9 9 0 11-18 0 9 9 0 0118 0z"
              />
            </svg>
          }
        />
        <StatCard
          label="Cart items"
          value={itemCount}
          color="bg-blue-50 text-blue-600"
          icon={
            <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z"
              />
            </svg>
          }
        />
        <StatCard
          label="Cart total"
          value={formatCurrency(total)}
          color="bg-emerald-50 text-emerald-600"
          icon={
            <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
              />
            </svg>
          }
        />
      </div>

      {/* Quick links */}
      <h2 className="text-lg font-semibold text-slate-900 mb-4">Quick access</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 mb-10">
        <QuickLink
          to="/products"
          label="Product Catalog"
          description="Browse and filter our full catalog. Add items directly to your cart."
          icon={
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4"
              />
            </svg>
          }
        />
        <QuickLink
          to="/cart"
          label="Shopping Cart"
          description="Review your cart, update quantities, and proceed to checkout."
          icon={
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z"
              />
            </svg>
          }
        />
        <QuickLink
          to={isAuthenticated ? '/auth/login' : '/auth/login'}
          label={isAuthenticated ? 'Your Account' : 'Sign In'}
          description={isAuthenticated ? `Logged in as ${user?.email}` : 'Sign in to access all features.'}
          icon={
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
              />
            </svg>
          }
        />
      </div>

      {/* Architecture info */}
      <Card className="bg-gradient-to-br from-primary-50 to-blue-50 border-primary-100">
        <div className="flex flex-col sm:flex-row gap-6">
          <div className="flex-1">
            <h3 className="text-base font-semibold text-slate-900 mb-3">MFE Architecture</h3>
            <div className="grid grid-cols-2 gap-2">
              {[
                { label: 'Shell', port: '3000', color: 'bg-purple-100 text-purple-700' },
                { label: 'Auth MFE', port: '3001', color: 'bg-blue-100 text-blue-700' },
                { label: 'Product MFE', port: '3002', color: 'bg-green-100 text-green-700' },
                { label: 'Cart MFE', port: '3003', color: 'bg-orange-100 text-orange-700' },
              ].map(({ label, port, color }) => (
                <div key={label} className={`flex items-center gap-2 px-3 py-2 rounded-lg ${color}`}>
                  <div className="w-1.5 h-1.5 rounded-full bg-current opacity-70" />
                  <span className="text-xs font-medium">{label}</span>
                  <span className="text-xs opacity-60 ml-auto">:{port}</span>
                </div>
              ))}
            </div>
          </div>
          <div className="flex-1">
            <h3 className="text-base font-semibold text-slate-900 mb-3">Communication</h3>
            <ul className="space-y-1.5 text-sm text-slate-600">
              <li className="flex items-center gap-2">
                <svg className="w-4 h-4 text-green-500 shrink-0" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                </svg>
                CustomEvent bus (cart:add, auth:login…)
              </li>
              <li className="flex items-center gap-2">
                <svg className="w-4 h-4 text-green-500 shrink-0" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                </svg>
                Zustand stores (singleton via federation)
              </li>
              <li className="flex items-center gap-2">
                <svg className="w-4 h-4 text-green-500 shrink-0" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                </svg>
                localStorage for auth persistence
              </li>
            </ul>
          </div>
        </div>
      </Card>
    </div>
  );
};

export default HomePage;
