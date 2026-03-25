'use client';

import NextLink from 'next/link';
import { useAuthStore } from '@/stores/authStore';
import { authApi } from '@/lib/api/auth.api';
import { useRouter } from 'next/navigation';
import type { ServerUser } from './Header';

interface HeaderAuthProps {
  labels: {
    dashboard: string;
    login: string;
    register: string;
    logout: string;
  };
  serverUser: ServerUser | null;
}

function UserAvatar({
  firstName,
  lastName,
  email,
}: {
  firstName?: string;
  lastName?: string;
  email: string;
}) {
  const initials =
    firstName || lastName
      ? `${firstName?.[0] ?? ''}${lastName?.[0] ?? ''}`.toUpperCase()
      : (email[0] ?? '?').toUpperCase();
  return (
    <div className="w-8 h-8 rounded-full bg-primary/10 border border-primary/20 flex items-center justify-center text-xs font-bold text-primary shrink-0 select-none">
      {initials}
    </div>
  );
}

export function HeaderAuth({ labels, serverUser }: HeaderAuthProps) {
  const { user, isInitialized, clear } = useAuthStore();
  const router = useRouter();

  async function handleLogout() {
    await authApi.logout();
    clear();
    router.push('/');
  }

  const displayUser = isInitialized ? user : serverUser;

  if (displayUser) {
    return (
      <div className="hidden md:flex items-center gap-1">
        <UserAvatar
          firstName={displayUser.firstName}
          lastName={displayUser.lastName}
          email={displayUser.email}
        />
        <NextLink
          href="/app/dashboard"
          className="px-3 py-1.5 text-sm font-semibold text-primary hover:bg-primary/10 rounded-lg transition-colors"
        >
          {labels.dashboard}
        </NextLink>
        <button
          onClick={handleLogout}
          className="cursor-pointer px-3 py-1.5 text-sm font-medium text-muted hover:text-foreground hover:bg-background rounded-lg transition-colors"
        >
          {labels.logout}
        </button>
      </div>
    );
  }

  return (
    <div className="hidden md:flex items-center gap-1.5">
      <NextLink
        href="/app/login"
        className="px-3 py-1.5 text-sm font-medium text-muted hover:text-foreground transition-colors rounded-lg hover:bg-background"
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
