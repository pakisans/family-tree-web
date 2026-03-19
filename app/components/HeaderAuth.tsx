'use client';

import NextLink from 'next/link';
import { useAuthStore } from '@/stores/authStore';
import { authApi } from '@/lib/api/auth.api';
import { useRouter } from 'next/navigation';

interface HeaderAuthProps {
  labels: {
    dashboard: string;
    login: string;
    register: string;
    logout: string;
  };
}

export function HeaderAuth({ labels }: HeaderAuthProps) {
  const { user, isInitialized, clear } = useAuthStore();
  const router = useRouter();

  async function handleLogout() {
    await authApi.logout();
    clear();
    router.push('/');
  }

  // Reserve exact space while auth state is being determined — prevents layout shift.
  // We render invisible "not logged in" buttons because that's the most common first-load state.
  if (!isInitialized) {
    return (
      <div className="hidden md:flex items-center gap-2 invisible" aria-hidden="true">
        <span className="px-3 py-1.5 text-sm font-medium">{labels.login}</span>
        <span className="px-4 py-1.5 text-sm font-semibold border-2 border-primary rounded-full">
          {labels.register}
        </span>
      </div>
    );
  }

  if (user) {
    return (
      <div className="hidden md:flex items-center gap-2">
        <span className="text-sm text-muted font-medium truncate max-w-[160px]">{user.email}</span>
        <NextLink
          href="/app/dashboard"
          className="px-4 py-1.5 text-sm font-semibold bg-primary text-white rounded-full hover:bg-primary-dark transition-all duration-200"
        >
          {labels.dashboard}
        </NextLink>
        <button
          onClick={handleLogout}
          className="cursor-pointer px-3 py-1.5 text-sm font-medium text-muted hover:text-foreground transition-colors"
        >
          {labels.logout}
        </button>
      </div>
    );
  }

  return (
    <div className="hidden md:flex items-center gap-2">
      <NextLink
        href="/app/login"
        className="px-3 py-1.5 text-sm font-medium text-muted hover:text-foreground transition-colors"
      >
        {labels.login}
      </NextLink>
      <NextLink
        href="/app/register"
        className="px-4 py-1.5 text-sm font-semibold border-2 border-primary text-primary rounded-full hover:bg-primary hover:text-white transition-all duration-200"
      >
        {labels.register}
      </NextLink>
    </div>
  );
}
