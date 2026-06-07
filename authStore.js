// src/store/authStore.js
import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export const useAuthStore = create(
  persist(
    (set, get) => ({
      user: null,
      token: null,

      login: (userData, token) => {
        set({ user: userData, token });
      },

      logout: () => {
        set({ user: null, token: null });
      },

      updateBalance: (newBalance) => {
        set(state => ({
          user: state.user ? { ...state.user, balance: newBalance } : null,
        }));
      },

      updateUser: (updates) => {
        set(state => ({
          user: state.user ? { ...state.user, ...updates } : null,
        }));
      },
    }),
    {
      name: 'mavzu-ai-auth',
    }
  )
);
