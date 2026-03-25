import { create } from 'zustand';
import type { AuthState, UserDto } from '@/types/auth.types';

interface AuthStore extends AuthState {
  setAccessToken: (token: string | null) => void;
  setUser: (user: UserDto | null) => void;
  setInitialized: (value: boolean) => void;
  setSession: (token: string, user: UserDto) => void;
  clear: () => void;
}

export const useAuthStore = create<AuthStore>((set) => ({
  accessToken: null,
  user: null,
  isInitialized: false,

  setAccessToken: (token) => set({ accessToken: token }),
  setUser: (user) => set({ user }),
  setInitialized: (value) => set({ isInitialized: value }),

  setSession: (accessToken, user) =>
    set({ accessToken, user, isInitialized: true }),

  clear: () =>
    set({ accessToken: null, user: null, isInitialized: true }),
}));
