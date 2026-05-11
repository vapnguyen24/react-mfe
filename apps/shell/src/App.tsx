import React from 'react';
import { BrowserRouter } from 'react-router-dom';
import { GlobalProviders } from './app/providers';
import AppRouter from './app/router';

const App: React.FC = () => (
  <BrowserRouter>
    <GlobalProviders>
      <AppRouter />
    </GlobalProviders>
  </BrowserRouter>
);

export default App;
