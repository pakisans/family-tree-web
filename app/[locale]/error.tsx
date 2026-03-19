'use client';

import { useEffect } from 'react';
import Link from 'next/link';
import { useLocale } from 'next-intl';
import { AlertCircleIcon, TreeLogoIcon } from '@/components/icons';

interface ErrorPageProps {
  error: Error & { digest?: string };
  reset: () => void;
}

const copy = {
  sr: {
    eyebrow: 'Došlo je do greške',
    title: 'Nešto je pošlo po zlu',
    description:
      'Neočekivana greška je sprečila učitavanje stranice. Pokušajte ponovo, ili se vratite na početnu.',
    retry: 'Pokušaj ponovo',
    home: 'Idi na početnu',
  },
  en: {
    eyebrow: 'An error occurred',
    title: 'Something went wrong',
    description:
      'An unexpected error prevented the page from loading. Please try again or return to the home page.',
    retry: 'Try again',
    home: 'Go home',
  },
} as const;

export default function LocaleError({ error, reset }: ErrorPageProps) {
  const locale = useLocale() as 'sr' | 'en';
  const t = copy[locale] ?? copy.sr;

  useEffect(() => {
    // Log to an error reporting service here if needed
    console.error('[Page error]', error);
  }, [error]);

  return (
    <main className="flex flex-col items-center justify-center min-h-[60vh] px-4 py-20 text-center">
      {/* Icon */}
      <div className="w-16 h-16 rounded-full bg-rose/10 flex items-center justify-center mb-8">
        <AlertCircleIcon className="w-8 h-8 text-rose" />
      </div>

      {/* Error number */}
      <p className="font-display text-8xl sm:text-9xl font-black text-rose/10 leading-none select-none mb-2">
        500
      </p>

      {/* Eyebrow */}
      <p className="text-xs font-semibold uppercase tracking-widest text-rose mb-3">{t.eyebrow}</p>

      {/* Title */}
      <h1 className="font-display text-2xl sm:text-3xl font-bold text-foreground mb-4">
        {t.title}
      </h1>

      {/* Description */}
      <p className="text-muted text-sm sm:text-base max-w-md mb-10">{t.description}</p>

      {/* Error digest for support reference */}
      {error.digest && (
        <p className="text-xs text-muted/60 font-mono mb-8">ID: {error.digest}</p>
      )}

      {/* Actions */}
      <div className="flex items-center gap-3 flex-wrap justify-center">
        <button
          onClick={reset}
          className="px-5 py-2.5 text-sm font-semibold border-2 border-border text-muted rounded-full hover:text-foreground hover:border-foreground/30 transition-colors"
        >
          {t.retry}
        </button>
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
