import React from 'react';
import { BrowserRouter } from 'react-router-dom';
import AuthRoutes from './routes/AuthRoutes';

const App: React.FC = () => (
  <BrowserRouter>
    <div className="min-h-screen bg-surface-secondary">
      <AuthRoutes standalone />
    </div>
  </BrowserRouter>
);

export default App;
