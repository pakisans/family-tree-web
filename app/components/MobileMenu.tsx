'use client';

import { useState } from 'react';
import NextLink from 'next/link';
import { Link, usePathname, useRouter } from '@/i18n/navigation';
import { useParams, useRouter as useNextRouter } from 'next/navigation';
import { useAuthStore } from '@/stores/authStore';
import { authApi } from '@/lib/api/auth.api';
import { MenuIcon, CloseIcon } from '@/components/icons';
import type { Locale } from '@/i18n/routing';

type NavHref = '/' | '/families' | '/about' | '/how-to-use' | '/donate';

interface MobileMenuProps {
  navItems: { href: NavHref; label: string }[];
  locale: Locale;
  labels: {
    login: string;
    register: string;
    dashboard: string;
    logout: string;
    loggedInAs: string;
  };
}

export function MobileMenu({ navItems, locale, labels }: MobileMenuProps) {
  const [isOpen, setIsOpen] = useState(false);
  const { user, isInitialized, clear } = useAuthStore();
  const pathname = usePathname();
  const router = useRouter();
  const params = useParams();
  const nextRouter = useNextRouter();

  function switchLocale(next: Locale) {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    router.replace({ pathname, params } as any, { locale: next });
    setIsOpen(false);
  }

  async function handleLogout() {
    await authApi.logout();
    clear();
    nextRouter.push('/');
    setIsOpen(false);
  }

  return (
    <>
      {/* Hamburger button */}
      <button
        onClick={() => setIsOpen((v) => !v)}
        className="cursor-pointer md:hidden p-2 rounded-md text-muted hover:text-foreground hover:bg-background transition-colors"
        aria-label={isOpen ? 'Zatvori meni' : 'Otvori meni'}
        aria-expanded={isOpen}
      >
        {isOpen ? <CloseIcon className="w-5 h-5" /> : <MenuIcon className="w-5 h-5" />}
      </button>

      {/* Dropdown — fixed below the 64px header so it never disrupts document flow */}
      {isOpen && (
        <>
          {/* Backdrop */}
          <div
            className="md:hidden fixed inset-0 top-16 z-40 bg-black/10"
            onClick={() => setIsOpen(false)}
          />
          {/* Menu panel */}
          <div className="md:hidden fixed top-16 left-0 right-0 z-50 border-t border-border bg-card shadow-lg">
            <nav className="max-w-7xl mx-auto px-4 py-4 flex flex-col gap-1">
              {navItems.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setIsOpen(false)}
                  className="px-3 py-2.5 text-sm font-medium text-foreground hover:text-primary hover:bg-background rounded-md transition-colors"
                >
                  {item.label}
                </Link>
              ))}

              {/* Auth section — only rendered once initialized to avoid flicker */}
              {isInitialized && (
                <>
                  {user ? (
                    <div className="border-t border-border pt-3 mt-2 flex flex-col gap-2">
                      <div className="px-3 py-1">
                        <p className="text-xs text-muted">{labels.loggedInAs}</p>
                        <p className="text-sm font-semibold text-foreground truncate">{user.email}</p>
                      </div>
                      <NextLink
                        href="/app/dashboard"
                        onClick={() => setIsOpen(false)}
                        className="px-4 py-2.5 text-sm font-semibold bg-primary text-white rounded-full text-center hover:bg-primary-dark transition-colors"
                      >
                        {labels.dashboard}
                      </NextLink>
                      <button
                        onClick={handleLogout}
                        className="cursor-pointer px-4 py-2.5 text-sm font-semibold border-2 border-border text-muted rounded-full text-center hover:text-foreground transition-colors"
                      >
                        {labels.logout}
                      </button>
                    </div>
                  ) : (
                    <div className="border-t border-border pt-3 mt-2 flex flex-col gap-2">
                      <NextLink
                        href="/app/login"
                        onClick={() => setIsOpen(false)}
                        className="px-4 py-2.5 text-sm font-semibold border-2 border-border text-muted rounded-full text-center hover:text-foreground transition-colors"
                      >
                        {labels.login}
                      </NextLink>
                      <NextLink
                        href="/app/register"
                        onClick={() => setIsOpen(false)}
                        className="px-4 py-2.5 text-sm font-semibold bg-primary text-white rounded-full text-center hover:bg-primary-dark transition-colors"
                      >
                        {labels.register}
                      </NextLink>
                    </div>
                  )}
                </>
              )}

              {/* Language switcher */}
              <div className="flex items-center gap-1 mt-3 px-1">
                <button
                  onClick={() => switchLocale('sr')}
                  className={`px-3 py-1.5 rounded-full text-xs font-semibold border transition-colors ${
                    locale === 'sr'
                      ? 'bg-primary text-white border-primary cursor-default'
                      : 'cursor-pointer border-border text-muted hover:text-foreground'
                  }`}
                >
                  SR
                </button>
                <button
                  onClick={() => switchLocale('en')}
                  className={`px-3 py-1.5 rounded-full text-xs font-semibold border transition-colors ${
                    locale === 'en'
                      ? 'bg-primary text-white border-primary cursor-default'
                      : 'cursor-pointer border-border text-muted hover:text-foreground'
                  }`}
                >
                  EN
                </button>
              </div>
            </nav>
          </div>
        </>
      )}
    </>
  );
}
