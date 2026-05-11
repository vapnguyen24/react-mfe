import React from 'react';
import { Link } from 'react-router-dom';
import { Card } from '@mfe/ui';

const RegisterPage: React.FC = () => (
  <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-primary-50 via-white to-slate-50 px-4">
    <div className="w-full max-w-md text-center">
      <Card>
        <div className="py-8">
          <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-primary-50 flex items-center justify-center">
            <svg className="w-8 h-8 text-primary-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                d="M18 9v3m0 0v3m0-3h3m-3 0h-3m-2-5a4 4 0 11-8 0 4 4 0 018 0zM3 20a6 6 0 0112 0v1H3v-1z"
              />
            </svg>
          </div>
          <h2 className="text-xl font-semibold text-slate-900 mb-2">Registration</h2>
          <p className="text-slate-500 text-sm mb-6">
            Registration is disabled in this demo. Use the demo accounts to sign in.
          </p>
          <Link
            to="/auth/login"
            className="inline-flex items-center px-4 py-2 bg-primary-600 text-white text-sm font-medium rounded-lg hover:bg-primary-700 transition-colors"
          >
            Go to login
          </Link>
        </div>
      </Card>
    </div>
  </div>
);

export default RegisterPage;
