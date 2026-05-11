import React from 'react';
import { BrowserRouter } from 'react-router-dom';
import ProductRoutes from './routes/ProductRoutes';

const App: React.FC = () => (
  <BrowserRouter>
    <div className="min-h-screen bg-surface-secondary">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <ProductRoutes standalone />
      </div>
    </div>
  </BrowserRouter>
);

export default App;
