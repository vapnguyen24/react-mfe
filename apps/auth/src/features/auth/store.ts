import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { eventBus, storage, STORAGE_KEYS } from '@mfe/shared';
import type { User } from '@mfe/types';
import { loginApi, logoutApi } from './api';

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

export const useAuthStore = create<AuthStore>()(
  persist(
    (set, get) => ({
      user: null,
      token: null,
      isAuthenticated: false,
      isLoading: false,
      error: null,

      login: async (email, password) => {
        set({ isLoading: true, error: null });
        try {
          const { user, token } = await loginApi({ email, password });
          storage.set(STORAGE_KEYS.AUTH_TOKEN, token);
          set({ user, token, isAuthenticated: true, isLoading: false });
          eventBus.emit('auth:login', user);
        } catch (err) {
          set({
            isLoading: false,
            error: err instanceof Error ? err.message : 'Login failed',
          });
        }
      },

      logout: async () => {
        set({ isLoading: true });
        try {
          await logoutApi();
        } finally {
          storage.remove(STORAGE_KEYS.AUTH_TOKEN);
          storage.remove(STORAGE_KEYS.AUTH_USER);
          set({ user: null, token: null, isAuthenticated: false, isLoading: false, error: null });
          eventBus.emit('auth:logout', undefined);
        }
      },

      clearError: () => set({ error: null }),
    }),
    {
      name: 'mfe-auth-storage',
      partialize: state => ({
        user: state.user,
        token: state.token,
        isAuthenticated: state.isAuthenticated,
      }),
    }
  )
);
