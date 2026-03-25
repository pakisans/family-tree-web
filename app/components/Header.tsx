import { getLocale, getTranslations } from 'next-intl/server';
import { cookies } from 'next/headers';
import { Link } from '@/i18n/navigation';
import { TreeLogoIcon } from '@/components/icons';
import { LanguageSwitcher } from './LanguageSwitcher';
import { HeaderAuth } from './HeaderAuth';
import { MobileMenu } from './MobileMenu';
import { NavLinks } from './NavLinks';
import type { Locale } from '@/i18n/routing';

export type ServerUser = {
  firstName?: string;
  lastName?: string;
  email: string;
};

export default async function Header() {
  const locale = (await getLocale()) as Locale;
  const t = await getTranslations('nav');

  const cookieStore = await cookies();
  const uiRaw = cookieStore.get('_ui')?.value;
  let serverUser: ServerUser | null = null;
  if (uiRaw) {
    try {
      serverUser = JSON.parse(uiRaw) as ServerUser;
    } catch {}
  }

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
          <div className="flex items-stretch gap-1">
            <Link href="/" className="flex items-center gap-2.5 mr-4 shrink-0">
              <div className="w-8 h-8 rounded-full bg-primary flex items-center justify-center shadow-sm shrink-0">
                <TreeLogoIcon className="w-4.5 h-4.5" />
              </div>
              <span className="font-display font-bold text-[17px] text-primary tracking-tight">
                Rodoslov
              </span>
            </Link>

            <nav className="hidden md:flex items-stretch">
              <NavLinks
                items={
                  navItems.slice(0, -1) as {
                    href: '/' | '/families' | '/about' | '/how-to-use';
                    label: string;
                  }[]
                }
              />
            </nav>
          </div>

          <div className="flex items-center gap-1.5">
            <Link
              href="/donate"
              className="hidden md:inline-flex items-center gap-1.5 px-4 py-1.5 mr-1 text-sm font-semibold bg-primary text-white rounded-full hover:bg-primary-dark transition-all duration-200 shadow-sm"
            >
              {t('donate')}
            </Link>
            <LanguageSwitcher locale={locale} />
            <HeaderAuth labels={authLabels} serverUser={serverUser} />
            <MobileMenu
              navItems={navItems}
              locale={locale}
              labels={mobileLabels}
            />
          </div>
        </div>
      </div>
    </header>
  );
}
