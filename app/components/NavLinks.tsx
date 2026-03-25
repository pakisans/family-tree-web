'use client';

import { usePathname, Link } from '@/i18n/navigation';

type NavHref = '/' | '/families' | '/about' | '/how-to-use' | '/donate';

interface NavLinksProps {
  items: { href: NavHref; label: string }[];
}

export function NavLinks({ items }: NavLinksProps) {
  const pathname = usePathname();

  return (
    <>
      {items.map((item) => {
        const isActive = item.href === '/' ? pathname === '/' : pathname.startsWith(item.href);
        return (
          <Link
            key={item.href}
            href={item.href}
            className={`relative px-3 py-2 text-sm font-medium transition-colors duration-150 ${
              isActive ? 'text-foreground' : 'text-muted hover:text-foreground'
            }`}
          >
            {item.label}
            <span
              className={`absolute bottom-0 left-2 right-2 h-[2px] rounded-full bg-primary transition-all duration-200 ${
                isActive ? 'opacity-100 scale-x-100' : 'opacity-0 scale-x-0'
              }`}
            />
          </Link>
        );
      })}
    </>
  );
}
