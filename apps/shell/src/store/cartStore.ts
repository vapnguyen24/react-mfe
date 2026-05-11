import { create } from 'zustand';
import { eventBus } from '@mfe/shared';
import type { CartState } from '@mfe/types';

interface ShellCartStore extends CartState {
  setCartState: (state: CartState) => void;
}

export const useShellCartStore = create<ShellCartStore>()(set => ({
  items: [],
  total: 0,
  itemCount: 0,
  setCartState: (cartState: CartState) => set(cartState),
}));

// Stay in sync with cart remote without importing the cart store directly
if (typeof window !== 'undefined') {
  eventBus.on('cart:updated', state => useShellCartStore.getState().setCartState(state));
}
