import { useAuthStore } from '@/stores/authStore';
import type { UserDto } from '@/types/auth.types';

interface CurrentUserResult {
  user: UserDto | null;
  isAuthenticated: boolean;
  isInitialized: boolean;
  isSuperAdmin: boolean;
}

export function useCurrentUser(): CurrentUserResult {
  const { user, isInitialized } = useAuthStore();

  return {
    user,
    isAuthenticated: user !== null,
    isInitialized,
    isSuperAdmin: user?.roles.includes('SuperAdmin') ?? false,
  };
}
