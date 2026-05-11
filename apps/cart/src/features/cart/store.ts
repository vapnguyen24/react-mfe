import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { eventBus } from '@mfe/shared';
import type { CartItem } from '@mfe/types';

interface CartStore {
  items: CartItem[];
  isLoading: boolean;

  addItem: (item: CartItem) => void;
  removeItem: (productId: string) => void;
  updateQuantity: (productId: string, quantity: number) => void;
  clearCart: () => void;
  getTotal: () => number;
  getItemCount: () => number;

  initEventListeners: () => () => void;
}

export const useCartStore = create<CartStore>()(
  persist(
    (set, get) => ({
      items: [],
      isLoading: false,

      addItem: (incoming: CartItem) => {
        set(state => {
          const existing = state.items.find(i => i.productId === incoming.productId);
          const items = existing
            ? state.items.map(i =>
                i.productId === incoming.productId
                  ? { ...i, quantity: i.quantity + incoming.quantity }
                  : i
              )
            : [...state.items, incoming];

          const updated = { items };
          eventBus.emit('cart:updated', {
            items,
            total: items.reduce((s, i) => s + i.price * i.quantity, 0),
            itemCount: items.reduce((s, i) => s + i.quantity, 0),
          });
          return updated;
        });
      },

      removeItem: (productId: string) => {
        set(state => {
          const items = state.items.filter(i => i.productId !== productId);
          eventBus.emit('cart:updated', {
            items,
            total: items.reduce((s, i) => s + i.price * i.quantity, 0),
            itemCount: items.reduce((s, i) => s + i.quantity, 0),
          });
          return { items };
        });
      },

      updateQuantity: (productId: string, quantity: number) => {
        if (quantity <= 0) {
          get().removeItem(productId);
          return;
        }
        set(state => {
          const items = state.items.map(i =>
            i.productId === productId ? { ...i, quantity } : i
          );
          return { items };
        });
      },

      clearCart: () => {
        set({ items: [] });
        eventBus.emit('cart:updated', { items: [], total: 0, itemCount: 0 });
      },

      getTotal: () =>
        get().items.reduce((sum, item) => sum + item.price * item.quantity, 0),

      getItemCount: () =>
        get().items.reduce((sum, item) => sum + item.quantity, 0),

      initEventListeners: () => {
        const unsubAdd = eventBus.on('cart:add', item => get().addItem(item));
        const unsubRemove = eventBus.on('cart:remove', ({ productId }) =>
          get().removeItem(productId)
        );
        const unsubClear = eventBus.on('cart:clear', () => get().clearCart());
        return () => {
          unsubAdd();
          unsubRemove();
          unsubClear();
        };
      },
    }),
    {
      name: 'mfe-cart-storage',
      partialize: state => ({ items: state.items }),
    }
  )
);
