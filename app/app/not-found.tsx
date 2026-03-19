import NextLink from 'next/link';
import { TreeLogoIcon } from '@/components/icons';
import { BackButton } from '@/components/ui/BackButton';

/**
 * 404 for the authenticated /app/* area.
 * Rendered inside AppLayout so the sidebar is visible.
 */
export default function AppNotFound() {
  return (
    <div className="flex flex-col items-center justify-center min-h-[50vh] text-center px-4 py-16">
      {/* Logo */}
      <div className="w-14 h-14 rounded-full bg-primary/10 flex items-center justify-center mb-6">
        <TreeLogoIcon className="w-7 h-7 text-primary" />
      </div>

      <p className="font-display text-7xl sm:text-8xl font-black text-primary/15 leading-none select-none mb-2">
        404
      </p>

      <p className="text-xs font-semibold uppercase tracking-widest text-primary mb-3">
        Nije pronađeno
      </p>

      <h1 className="font-display text-xl sm:text-2xl font-bold text-foreground mb-3">
        Stranica nije pronađena
      </h1>

      <p className="text-muted text-sm max-w-sm mb-10">
        Stranica ili resurs koji tražite ne postoji.
      </p>

      <div className="flex items-center gap-3 flex-wrap justify-center">
        <BackButton label="Nazad" />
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
