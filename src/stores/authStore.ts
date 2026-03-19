/**
 * Auth store — the only client-side state that warrants Zustand.
 *
 * Stores:
 * - accessToken (in memory only — never persisted)
 * - current user object (UserDto: userId, email, roles)
 * - isInitialized flag (did we try to bootstrap the session yet?)
 *
 * Lifecycle:
 * 1. App boots → isInitialized = false
 * 2. AuthProvider calls authApi.getSession() on mount
 * 3. On success: setSession(token, user) → isInitialized = true
 * 4. On failure: clear() → isInitialized = true, user = null
 */

import { create } from 'zustand';
import type { AuthState, UserDto } from '@/types/auth.types';

interface AuthStore extends AuthState {
  setAccessToken: (token: string | null) => void;
  setUser: (user: UserDto | null) => void;
  setInitialized: (value: boolean) => void;
  /** Set both token and user at once (on login/refresh success) */
  setSession: (token: string, user: UserDto) => void;
  /** Clear everything (on logout or auth failure) */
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
