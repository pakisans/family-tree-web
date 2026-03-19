/**
 * Public header — Server Component.
 *
 * Static parts (logo, nav, donate link) are rendered on the server — no JS needed,
 * no hydration required, fully indexable by search engines.
 *
 * Interactive parts are small client sub-components:
 *  - LanguageSwitcher  — locale switching
 *  - HeaderAuth        — login/register/dashboard buttons, no layout shift
 *  - MobileMenu        — hamburger + drawer (state lives here)
 */

import { getLocale, getTranslations } from 'next-intl/server';
import { Link } from '@/i18n/navigation';
import { TreeLogoIcon } from '@/components/icons';
import { LanguageSwitcher } from './LanguageSwitcher';
import { HeaderAuth } from './HeaderAuth';
import { MobileMenu } from './MobileMenu';
import type { Locale } from '@/i18n/routing';

export default async function Header() {
  const locale = (await getLocale()) as Locale;
  const t = await getTranslations('nav');

  const navItems = [
    { href: '/' as const, label: t('home') },
    { href: '/families' as const, label: t('families') },
    { href: '/about' as const, label: t('about') },
    { href: '/how-to-use' as const, label: t('howToUse') },
    { href: '/donate' as const, label: t('donate') },
  ];

  const authLabels = {
    dashboard: t('dashboard'),
    login: t('login'),
    register: t('register'),
    logout: t('logout'),
  };

  const mobileLabels = {
    ...authLabels,
    loggedInAs: locale === 'sr' ? 'Ulogovani kao' : 'Logged in as',
  };

  return (
    <header className="sticky top-0 z-50 bg-card/95 backdrop-blur-sm border-b border-border shadow-sm">
      <div className="max-w-7xl 2xl:max-w-screen-2xl mx-auto px-4 sm:px-6 lg:px-8 2xl:px-12">
        <div className="flex items-center justify-between h-16">
          {/* Logo — server rendered */}
          <Link href="/" className="flex items-center gap-2.5 group">
            <div className="w-9 h-9 rounded-full bg-primary flex items-center justify-center shadow-sm shrink-0">
              <TreeLogoIcon className="w-5 h-5" />
            </div>
            <div className="flex flex-col leading-none">
              <span className="font-display font-bold text-lg text-primary tracking-tight">
                Rodoslov
              </span>
              <span className="text-[10px] text-muted tracking-widest uppercase font-medium">
                {locale === 'sr' ? 'Porodično Stablo' : 'Family Tree'}
              </span>
            </div>
          </Link>

          {/* Desktop navigation — server rendered, no JS */}
          <nav className="hidden md:flex items-center gap-1">
            {navItems.slice(0, -1).map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="px-3 py-2 text-sm font-medium text-muted hover:text-foreground rounded-md hover:bg-background transition-all duration-150"
              >
                {item.label}
              </Link>
            ))}
            <Link
              href="/donate"
              className="ml-3 px-5 py-2 text-sm font-semibold bg-primary text-white rounded-full hover:bg-primary-dark transition-all duration-200 shadow-sm"
            >
              {t('donate')}
            </Link>
          </nav>

          {/* Right side: language switcher + auth + mobile hamburger */}
          <div className="flex items-center gap-3">
            {/* Language switcher — client (needs router for switching) */}
            <LanguageSwitcher locale={locale} />

            {/* Auth buttons — client, but reserves space to prevent layout shift */}
            <HeaderAuth labels={authLabels} />

            {/* Mobile menu — client (needs useState) */}
            <MobileMenu navItems={navItems} locale={locale} labels={mobileLabels} />
          </div>
        </div>
      </div>
    </header>
  );
}
