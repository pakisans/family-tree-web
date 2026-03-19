import { getLocale } from 'next-intl/server';
import Link from 'next/link';
import { TreeLogoIcon } from '@/components/icons';
import { BackButton } from '@/components/ui/BackButton';
import type { Locale } from '@/i18n/routing';

const copy = {
  sr: {
    eyebrow: 'Greška 404',
    title: 'Stranica nije pronađena',
    description:
      'Stranica koju tražite ne postoji, premještena je ili je link koji ste pratili pogrešan.',
    home: 'Idi na početnu',
    back: 'Nazad',
  },
  en: {
    eyebrow: 'Error 404',
    title: 'Page not found',
    description:
      "The page you're looking for doesn't exist, has been moved, or the link you followed is incorrect.",
    home: 'Go home',
    back: 'Go back',
  },
};

export default async function LocaleNotFound() {
  const locale = (await getLocale()) as Locale;
  const t = copy[locale] ?? copy.sr;

  return (
    <main className="flex flex-col items-center justify-center min-h-[60vh] px-4 py-20 text-center">
      {/* Logo mark */}
      <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mb-8">
        <TreeLogoIcon className="w-8 h-8 text-primary" />
      </div>

      {/* Error number */}
      <p className="font-display text-8xl sm:text-9xl font-black text-primary/15 leading-none select-none mb-2">
        404
      </p>

      {/* Eyebrow */}
      <p className="text-xs font-semibold uppercase tracking-widest text-primary mb-3">
        {t.eyebrow}
      </p>

      {/* Title */}
      <h1 className="font-display text-2xl sm:text-3xl font-bold text-foreground mb-4">
        {t.title}
      </h1>

      {/* Description */}
      <p className="text-muted text-sm sm:text-base max-w-md mb-10">{t.description}</p>

      {/* Actions */}
      <div className="flex items-center gap-3 flex-wrap justify-center">
        <BackButton label={t.back} />
        <Link
          href="/"
          className="px-6 py-2.5 text-sm font-semibold bg-primary text-white rounded-full hover:bg-primary-dark transition-colors shadow-sm"
        >
          {t.home}
        </Link>
      </div>
    </main>
  );
}
