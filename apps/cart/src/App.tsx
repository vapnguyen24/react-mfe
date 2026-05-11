import React from 'react';
import { BrowserRouter } from 'react-router-dom';
import CartRoutes from './routes/CartRoutes';

const App: React.FC = () => (
  <BrowserRouter>
    <div className="min-h-screen bg-surface-secondary">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <CartRoutes standalone />
      </div>
    </div>
  </BrowserRouter>
);

export default App;
