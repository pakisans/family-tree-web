'use client';

/**
 * AuthProvider — bootstraps the user session on mount.
 *
 * Calls GET /api/auth/session which reads the httpOnly refresh token cookie,
 * calls the backend refresh endpoint, and returns { accessToken, user }.
 *
 * WHY the module-level flag + isInitialized guard:
 *
 * Problem 1 — React strict mode double-invocation:
 *   In development, effects fire twice. Both calls hit the backend refresh
 *   endpoint concurrently with the same single-use token. The second call
 *   fails (token already rotated) → clear() → user loses their session.
 *   Fix: module-level `sessionBootstrapped` ensures getSession() fires once.
 *
 * Problem 2 — Login-while-getSession-is-pending race condition:
 *   getSession() fires on mount. The user fills in the login form and submits
 *   before the getSession() response arrives (the 401 response can take 100ms+).
 *   When the delayed 401 response finally arrives, clear() is called, wiping
 *   the session that was just set by the login → spinner → redirect to login
 *   → proxy.ts sees rt cookie → redirect to dashboard → infinite loop.
 *   Fix: check isInitialized from the store before processing the response.
 *   If auth is already initialized (by login/register form), skip the response.
 */

import { useEffect, type ReactNode } from 'react';
import { authApi } from '@/lib/api/auth.api';
import { useAuthStore } from '@/stores/authStore';

interface AuthProviderProps {
  children: ReactNode;
}

// Prevents double-invocation in React strict mode (development).
let sessionBootstrapped = false;

export function AuthProvider({ children }: AuthProviderProps) {
  const { setSession, clear } = useAuthStore();

  useEffect(() => {
    if (sessionBootstrapped) return;
    sessionBootstrapped = true;

    authApi.getSession()
      .then((session) => {
        // If auth was already initialized by the login/register form
        // while this request was in-flight, do not overwrite that state.
        if (useAuthStore.getState().isInitialized) return;

        if (session) {
          setSession(session.accessToken, session.user);
        } else {
          clear();
        }
      })
      .catch(() => {
        if (!useAuthStore.getState().isInitialized) clear();
      });
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  return <>{children}</>;
}
