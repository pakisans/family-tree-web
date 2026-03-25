import { cookies } from 'next/headers';
import Link from 'next/link';
import { TreeLogoIcon } from '@/components/icons';
import { BackButton } from '@/components/ui/BackButton';
import { LOCALE_COOKIE, type Locale } from '@/i18n/routing';

const translations: Record<Locale, { badge: string; title: string; subtitle: string; back: string; home: string }> = {
  sr: {
    badge: 'Greška 404',
    title: 'Stranica nije pronađena',
    subtitle: 'Stranica koju tražite ne postoji ili je premeštena.',
    back: 'Nazad',
    home: 'Idi na početnu',
  },
  en: {
    badge: 'Error 404',
    title: 'Page not found',
    subtitle: 'The page you are looking for does not exist or has been moved.',
    back: 'Back',
    home: 'Go to home',
  },
};

export default async function RootNotFound() {
  const cookieStore = await cookies();
  const raw = cookieStore.get(LOCALE_COOKIE)?.value;
  const locale: Locale = raw === 'en' ? 'en' : 'sr';
  const t = translations[locale];

  return (
    <div className="flex min-h-screen bg-background items-center justify-center px-4">
      <div className="flex flex-col items-center text-center max-w-lg">
        <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mb-8">
          <TreeLogoIcon className="w-8 h-8 text-primary" />
        </div>

        <p className="font-display text-8xl sm:text-9xl font-black text-primary/15 leading-none select-none mb-2">
          404
        </p>

        <p className="text-xs font-semibold uppercase tracking-widest text-primary mb-3">
          {t.badge}
        </p>

        <h1 className="font-display text-2xl sm:text-3xl font-bold text-foreground mb-4">
          {t.title}
        </h1>

        <p className="text-muted text-sm sm:text-base mb-10">
          {t.subtitle}
        </p>

        <div className="flex items-center gap-3 flex-wrap justify-center">
          <BackButton label={t.back} />
          <Link
            href="/"
            className="px-6 py-2.5 text-sm font-semibold bg-primary text-white rounded-full hover:bg-primary-dark transition-colors shadow-sm"
          >
            {t.home}
          </Link>
        </div>
      </div>
    </div>
  );
}
