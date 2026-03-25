'use client';

import { useEffect, useState } from 'react';
import { Playfair_Display, Inter } from 'next/font/google';
import './globals.css';

const playfair = Playfair_Display({
  variable: '--font-playfair',
  subsets: ['latin'],
  display: 'swap',
  weight: ['400', '700', '900'],
});

const inter = Inter({
  variable: '--font-inter',
  subsets: ['latin'],
  display: 'swap',
});

const translations = {
  sr: {
    badge: 'Kritična greška',
    title: 'Aplikacija nije mogla da se učita',
    subtitle: 'Došlo je do neočekivane greške. Osvežite stranicu da biste nastavili.',
    retry: 'Pokušaj ponovo',
  },
  en: {
    badge: 'Critical error',
    title: 'The application could not load',
    subtitle: 'An unexpected error occurred. Refresh the page to continue.',
    retry: 'Try again',
  },
};

interface GlobalErrorProps {
  error: Error & { digest?: string };
  reset: () => void;
}

export default function GlobalError({ error, reset }: GlobalErrorProps) {
  const [locale] = useState<'sr' | 'en'>(() => {
    if (typeof document === 'undefined') return 'sr';
    const m = document.cookie.match(/(?:^|;\s*)NEXT_LOCALE=([^;]+)/);
    return m?.[1] === 'en' ? 'en' : 'sr';
  });

  useEffect(() => {
    console.error('[Global error]', error);
  }, [error]);

  const t = translations[locale];

  return (
    <html lang={locale} className={`${playfair.variable} ${inter.variable}`}>
      <body className="antialiased bg-background text-foreground font-sans">
        <div className="flex min-h-screen items-center justify-center px-4">
          <div className="flex flex-col items-center text-center max-w-lg">
            <div className="w-16 h-16 rounded-full bg-rose/10 flex items-center justify-center mb-8">
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth={2}
                className="w-8 h-8 text-rose"
              >
                <circle cx={12} cy={12} r={10} />
                <line x1={12} y1={8} x2={12} y2={12} />
                <line x1={12} y1={16} x2={12.01} y2={16} />
              </svg>
            </div>

            <p className="text-xs font-semibold uppercase tracking-widest text-rose mb-3">
              {t.badge}
            </p>

            <h1 className="font-display text-2xl sm:text-3xl font-bold text-foreground mb-4">
              {t.title}
            </h1>

            <p className="text-muted text-sm sm:text-base mb-10">
              {t.subtitle}
            </p>

            {error.digest && (
              <p className="text-xs font-mono text-muted/50 mb-6">
                ID: {error.digest}
              </p>
            )}

            <button
              onClick={reset}
              className="px-6 py-2.5 text-sm font-semibold bg-primary text-white rounded-full hover:bg-primary-dark transition-colors shadow-sm cursor-pointer"
            >
              {t.retry}
            </button>
          </div>
        </div>
      </body>
    </html>
  );
}
