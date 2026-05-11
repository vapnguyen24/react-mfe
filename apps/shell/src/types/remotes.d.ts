declare module 'auth/AuthRoutes' {
  import type React from 'react';
  interface AuthRoutesProps {
    standalone?: boolean;
  }
  const AuthRoutes: React.FC<AuthRoutesProps>;
  export default AuthRoutes;
}

declare module 'auth/authStore' {
  import type { User } from '@mfe/types';
  interface AuthStore {
    user: User | null;
    token: string | null;
    isAuthenticated: boolean;
    isLoading: boolean;
    error: string | null;
    login: (email: string, password: string) => Promise<void>;
    logout: () => Promise<void>;
    clearError: () => void;
  }
  export const useAuthStore: import('zustand').UseBoundStore<import('zustand').StoreApi<AuthStore>>;
}

declare module 'product/ProductRoutes' {
  import type React from 'react';
  interface ProductRoutesProps {
    standalone?: boolean;
  }
  const ProductRoutes: React.FC<ProductRoutesProps>;
  export default ProductRoutes;
}

declare module 'cart/CartRoutes' {
  import type React from 'react';
  interface CartRoutesProps {
    standalone?: boolean;
  }
  const CartRoutes: React.FC<CartRoutesProps>;
  export default CartRoutes;
}

declare module 'cart/cartStore' {
  import type { CartItem, CartState } from '@mfe/types';
  interface CartStore {
    items: CartItem[];
    addItem: (item: CartItem) => void;
    removeItem: (productId: string) => void;
    clearCart: () => void;
    getTotal: () => number;
    getItemCount: () => number;
    initEventListeners: () => () => void;
  }
  export const useCartStore: import('zustand').UseBoundStore<import('zustand').StoreApi<CartStore>>;
}
