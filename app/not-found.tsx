import Link from 'next/link';
import { TreeLogoIcon } from '@/components/icons';
import { BackButton } from '@/components/ui/BackButton';

/**
 * Root-level 404 — catches unmatched routes outside [locale] (e.g. /app/* 404s).
 * Rendered inside root layout (no locale context), so content is in Serbian.
 */
export default function RootNotFound() {
  return (
    <div className="flex min-h-screen bg-background items-center justify-center px-4">
      <div className="flex flex-col items-center text-center max-w-lg">
        {/* Logo */}
        <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mb-8">
          <TreeLogoIcon className="w-8 h-8 text-primary" />
        </div>

        {/* Error number */}
        <p className="font-display text-8xl sm:text-9xl font-black text-primary/15 leading-none select-none mb-2">
          404
        </p>

        <p className="text-xs font-semibold uppercase tracking-widest text-primary mb-3">
          Greška 404
        </p>

        <h1 className="font-display text-2xl sm:text-3xl font-bold text-foreground mb-4">
          Stranica nije pronađena
        </h1>

        <p className="text-muted text-sm sm:text-base mb-10">
          Stranica koju tražite ne postoji ili je premještena.
        </p>

        <div className="flex items-center gap-3 flex-wrap justify-center">
          <BackButton label="Nazad" />
          <Link
            href="/"
            className="px-6 py-2.5 text-sm font-semibold bg-primary text-white rounded-full hover:bg-primary-dark transition-colors shadow-sm"
          >
            Idi na početnu
          </Link>
        </div>
      </div>
    </div>
  );
}
