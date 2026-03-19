'use client';

import { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { cn } from '@/utils/cn';
import { useCurrentUser } from '@/hooks/useCurrentUser';
import { useAuthStore } from '@/stores/authStore';
import { authApi } from '@/lib/api/auth.api';
import { useRouter } from 'next/navigation';
import {
  TreeLogoIcon,
  GridIcon,
  BuildingIcon,
  ShieldCheckIcon,
  LogoutIcon,
  MenuIcon,
  CloseIcon,
} from '@/components/icons';

interface NavItem {
  href: string;
  label: string;
  icon: React.ReactNode;
  adminOnly?: boolean;
}

const NAV_ITEMS: NavItem[] = [
  {
    href: '/app/dashboard',
    label: 'Kontrolna tabla',
    icon: <GridIcon className="w-5 h-5 3xl:w-6 3xl:h-6" />,
  },
  {
    href: '/app/families',
    label: 'Porodice',
    icon: <BuildingIcon className="w-5 h-5 3xl:w-6 3xl:h-6" />,
  },
  {
    href: '/app/admin',
    label: 'Admin',
    icon: <ShieldCheckIcon className="w-5 h-5 3xl:w-6 3xl:h-6" />,
    adminOnly: true,
  },
];

export function AppSidebar() {
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const pathname = usePathname();
  const { user, isSuperAdmin } = useCurrentUser();
  const { clear } = useAuthStore();
  const router = useRouter();

  const handleLogout = async () => {
    await authApi.logout();
    clear();
    router.push('/app/login');
  };

  const visibleItems = NAV_ITEMS.filter(
    (item) => !item.adminOnly || isSuperAdmin,
  );

  const navContent = (
    <>
      {/* Navigation */}
      <nav className="flex-1 px-3 3xl:px-4 py-4 3xl:py-6 space-y-1 3xl:space-y-2 overflow-y-auto">
        {visibleItems.map((item) => {
          const isActive =
            pathname === item.href || pathname.startsWith(item.href + '/');
          return (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => setIsMobileOpen(false)}
              className={cn(
                'flex items-center gap-3 px-3 3xl:px-4 py-2.5 3xl:py-3.5 rounded-xl text-sm 3xl:text-base font-medium transition-colors',
                isActive
                  ? 'bg-primary/10 text-primary'
                  : 'text-muted hover:text-foreground hover:bg-background',
              )}
            >
              {item.icon}
              {item.label}
            </Link>
          );
        })}
      </nav>

      {/* User + Logout */}
      <div className="px-3 3xl:px-4 py-4 3xl:py-5 border-t border-border shrink-0">
        <div className="px-3 py-2 mb-2">
          <p className="text-xs 3xl:text-sm text-muted truncate">
            {user?.email}
          </p>
        </div>
        <button
          onClick={handleLogout}
          className="cursor-pointer flex items-center gap-3 w-full px-3 3xl:px-4 py-2.5 3xl:py-3.5 rounded-xl text-sm 3xl:text-base font-medium text-muted hover:text-rose hover:bg-rose/5 transition-colors"
        >
          <LogoutIcon className="w-5 h-5 3xl:w-6 3xl:h-6" />
          Odjavi se
        </button>
      </div>
    </>
  );

  return (
    <>
      {/* ── Mobile top bar ─────────────────────────────────────────── */}
      <div className="md:hidden fixed top-0 left-0 right-0 z-40 h-14 bg-card border-b border-border flex items-center gap-3 px-4 shadow-sm">
        <button
          onClick={() => setIsMobileOpen(true)}
          aria-label="Otvori meni"
          className="cursor-pointer p-2 -ml-2 rounded-lg text-muted hover:text-foreground hover:bg-background transition-colors"
        >
          <MenuIcon className="w-5 h-5" />
        </button>
        <Link href="/app/dashboard" className="flex items-center gap-2 group">
          <div className="w-7 h-7 rounded-full bg-primary flex items-center justify-center shrink-0">
            <TreeLogoIcon className="w-4 h-4" />
          </div>
          <span className="font-display font-bold text-base text-primary">
            Rodoslov
          </span>
        </Link>
      </div>

      {/* ── Mobile overlay drawer ──────────────────────────────────── */}
      {isMobileOpen && (
        <div className="md:hidden fixed inset-0 z-50 flex">
          {/* Backdrop */}
          <div
            className="absolute inset-0 bg-black/40 backdrop-blur-sm"
            onClick={() => setIsMobileOpen(false)}
          />
          {/* Drawer */}
          <aside className="relative flex flex-col w-72 max-w-[82vw] bg-card h-full shadow-2xl">
            {/* Drawer header */}
            <div className="px-4 py-4 border-b border-border flex items-center justify-between shrink-0">
              <Link
                href="/app/dashboard"
                onClick={() => setIsMobileOpen(false)}
                className="flex items-center gap-2.5"
              >
                <div className="w-8 h-8 rounded-full bg-primary flex items-center justify-center shrink-0">
                  <TreeLogoIcon className="w-4 h-4" />
                </div>
                <span className="font-display font-bold text-base text-primary">
                  Rodoslov
                </span>
              </Link>
              <button
                onClick={() => setIsMobileOpen(false)}
                aria-label="Zatvori meni"
                className="cursor-pointer p-1.5 rounded-lg text-muted hover:text-foreground hover:bg-background transition-colors"
              >
                <CloseIcon className="w-5 h-5" />
              </button>
            </div>
            {navContent}
          </aside>
        </div>
      )}

      {/* ── Desktop sidebar ────────────────────────────────────────── */}
      <aside className="hidden md:flex w-64 2xl:w-72 3xl:w-80 shrink-0 flex-col bg-card border-r border-border min-h-screen sticky top-0 h-screen">
        {/* Logo */}
        <div className="px-5 3xl:px-7 py-5 3xl:py-6 border-b border-border shrink-0">
          <Link href="/" className="flex items-center gap-2.5">
            <div className="w-8 h-8 3xl:w-11 3xl:h-11 rounded-full bg-primary flex items-center justify-center shrink-0">
              <TreeLogoIcon className="w-4 h-4 3xl:w-6 3xl:h-6" />
            </div>
            <span className="font-display font-bold text-base 3xl:text-xl text-primary">
              Rodoslov
            </span>
          </Link>
        </div>
        {navContent}
      </aside>
    </>
  );
}
