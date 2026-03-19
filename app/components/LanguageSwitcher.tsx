'use client';

import { usePathname, useRouter } from '@/i18n/navigation';
import { useParams } from 'next/navigation';
import type { Locale } from '@/i18n/routing';

interface LanguageSwitcherProps {
  locale: Locale;
  className?: string;
  itemClassName?: string;
}

export function LanguageSwitcher({ locale, className, itemClassName }: LanguageSwitcherProps) {
  const pathname = usePathname();
  const router = useRouter();
  const params = useParams();

  function switchLocale(next: Locale) {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    router.replace({ pathname, params } as any, { locale: next });
  }

  const activeClass = itemClassName
    ? `${itemClassName} bg-primary text-white cursor-default`
    : 'px-3 py-1.5 transition-colors bg-primary text-white cursor-default';
  const inactiveClass = itemClassName
    ? `${itemClassName} cursor-pointer text-muted hover:text-foreground hover:bg-background`
    : 'px-3 py-1.5 transition-colors cursor-pointer text-muted hover:text-foreground hover:bg-background';

  return (
    <div
      className={
        className ??
        'hidden sm:flex items-center border border-border rounded-full overflow-hidden text-xs font-semibold'
      }
    >
      <button
        onClick={() => switchLocale('sr')}
        className={locale === 'sr' ? activeClass : inactiveClass}
        aria-label="Srpski"
        aria-current={locale === 'sr' ? 'true' : undefined}
      >
        SR
      </button>
      <button
        onClick={() => switchLocale('en')}
        className={locale === 'en' ? activeClass : inactiveClass}
        aria-label="English"
        aria-current={locale === 'en' ? 'true' : undefined}
      >
        EN
      </button>
    </div>
  );
}
