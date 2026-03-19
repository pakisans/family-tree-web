'use client';

import { useEffect } from 'react';
import NextLink from 'next/link';
import { AlertCircleIcon } from '@/components/icons';

interface ErrorPageProps {
  error: Error & { digest?: string };
  reset: () => void;
}

/**
 * Error boundary for the authenticated /app/* area.
 * Rendered inside AppLayout (sidebar is visible).
 */
export default function AppError({ error, reset }: ErrorPageProps) {
  useEffect(() => {
    console.error('[App error]', error);
  }, [error]);

  return (
    <div className="flex flex-col items-center justify-center min-h-[50vh] text-center px-4 py-16">
      {/* Icon */}
      <div className="w-14 h-14 rounded-full bg-rose/10 flex items-center justify-center mb-6">
        <AlertCircleIcon className="w-7 h-7 text-rose" />
      </div>

      <p className="text-xs font-semibold uppercase tracking-widest text-rose mb-3">
        Greška
      </p>

      <h1 className="font-display text-xl sm:text-2xl font-bold text-foreground mb-3">
        Nešto je pošlo po zlu
      </h1>

      <p className="text-muted text-sm max-w-sm mb-2">
        Greška je sprečila učitavanje ove stranice. Pokušajte ponovo ili se vratite na kontrolnu
        tablu.
      </p>

      {error.digest && (
        <p className="text-xs text-muted/50 font-mono mb-8">ID: {error.digest}</p>
      )}

      {!error.digest && <div className="mb-8" />}

      <div className="flex items-center gap-3 flex-wrap justify-center">
        <button
          onClick={reset}
          className="cursor-pointer px-5 py-2.5 text-sm font-semibold border-2 border-border text-muted rounded-full hover:text-foreground transition-colors"
        >
          Pokušaj ponovo
        </button>
        <NextLink
          href="/app/dashboard"
          className="px-6 py-2.5 text-sm font-semibold bg-primary text-white rounded-full hover:bg-primary-dark transition-colors shadow-sm"
        >
          Kontrolna tabla
        </NextLink>
      </div>
    </div>
  );
}
