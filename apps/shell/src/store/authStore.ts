import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { eventBus, storage, STORAGE_KEYS } from '@mfe/shared';
import type { User } from '@mfe/types';

interface ShellAuthStore {
  user: User | null;
  isAuthenticated: boolean;
  setAuth: (user: User) => void;
  clearAuth: () => void;
}

export const useShellAuthStore = create<ShellAuthStore>()(
  persist(
    set => ({
      user: null,
      isAuthenticated: false,

      setAuth: (user: User) => set({ user, isAuthenticated: true }),
      clearAuth: () => {
        storage.remove(STORAGE_KEYS.AUTH_TOKEN);
        set({ user: null, isAuthenticated: false });
      },
    }),
    {
      name: 'mfe-auth-storage',
      partialize: state => ({ user: state.user, isAuthenticated: state.isAuthenticated }),
    }
  )
);

// Sync with auth remote events
if (typeof window !== 'undefined') {
  eventBus.on('auth:login', user => useShellAuthStore.getState().setAuth(user));
  eventBus.on('auth:logout', () => useShellAuthStore.getState().clearAuth());
}
