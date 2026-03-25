'use client';

import { useEffect, type ReactNode } from 'react';
import { authApi } from '@/lib/api/auth.api';
import { useAuthStore } from '@/stores/authStore';

interface AuthProviderProps {
  children: ReactNode;
}

let sessionBootstrapped = false;

export function AuthProvider({ children }: AuthProviderProps) {
  const { setSession, clear } = useAuthStore();

  useEffect(() => {
    if (sessionBootstrapped) return;
    sessionBootstrapped = true;

    authApi
      .getSession()
      .then((session) => {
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
