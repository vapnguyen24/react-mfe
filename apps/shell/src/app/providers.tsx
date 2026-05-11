import React, { useEffect } from 'react';
import { useShellCartStore } from '../store/cartStore';
import { eventBus } from '@mfe/shared';
import type { CartState } from '@mfe/types';

export const GlobalProviders: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  useEffect(() => {
    // Sync cart badge in navbar from any cart events
    const unsub = eventBus.on('cart:updated', (state: CartState) => {
      useShellCartStore.getState().setCartState(state);
    });
    return unsub;
  }, []);

  return <>{children}</>;
};
