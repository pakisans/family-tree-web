'use client';

import { useEffect } from 'react';
import { useRouter, usePathname } from 'next/navigation';
import { useAuthStore } from '@/stores/authStore';
import { AppSidebar } from '@/components/layout/AppSidebar';
import { FullPageSpinner } from '@/components/ui/Spinner';

const AUTH_ONLY_PATHS = ['/app/login', '/app/register'];

export function AppAuthGuard({ children }: { children: React.ReactNode }) {
  const { user, isInitialized } = useAuthStore();
  const router = useRouter();
  const pathname = usePathname();

  const isAuthPage = AUTH_ONLY_PATHS.some((p) => pathname.startsWith(p));

  useEffect(() => {
    if (!isInitialized) return;
    if (!isAuthPage && !user) {
      router.replace(`/app/login?from=${encodeURIComponent(pathname)}`);
    }
  }, [isInitialized, user, isAuthPage, pathname, router]);

  if (!isInitialized && !isAuthPage) {
    return <FullPageSpinner />;
  }

  if (isAuthPage) {
    return <>{children}</>;
  }

  if (!user) return <FullPageSpinner />;

  return (
    <div className="flex min-h-screen bg-background">
      <AppSidebar />
      <main className="flex-1 overflow-auto pt-14 md:pt-0">
        <div className="px-4 sm:px-6 lg:px-10 2xl:px-14 3xl:px-20 py-5 sm:py-8 2xl:py-12 3xl:py-16">
          {children}
        </div>
      </main>
    </div>
  );
}
