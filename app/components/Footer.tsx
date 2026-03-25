import { getTranslations } from 'next-intl/server';
import { Link } from '@/i18n/navigation';
import { TreeLogoIcon, HeartIcon } from '@/components/icons';

const currentYear = new Date().getFullYear();

export default async function Footer() {
  const t = await getTranslations('footer');
  const tLinks = await getTranslations('footer.links');

  const footerLinks = [
    {
      title: t('exploreTitle'),
      items: [
        { href: '/families' as const, label: tLinks('families') },
        { href: '/how-to-use' as const, label: tLinks('howToUse') },
        { href: '/about' as const, label: tLinks('about') },
        { href: '/donate' as const, label: tLinks('donate') },
      ],
    },
    {
      title: t('projectTitle'),
      items: [
        { href: '/about' as const, label: tLinks('about') },
        { href: '/donate' as const, label: tLinks('donate') },
        { href: '/about' as const, label: tLinks('contact') },
      ],
    },
    {
      title: t('legalTitle'),
      items: [
        { href: '/about' as const, label: tLinks('privacy') },
        { href: '/about' as const, label: tLinks('terms') },
      ],
    },
  ];

  return (
    <footer className="bg-primary-dark text-white">
      <div className="max-w-7xl 2xl:max-w-screen-2xl mx-auto px-4 sm:px-6 lg:px-8 2xl:px-12 pt-12 sm:pt-16 pb-8 sm:pb-10">
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-10 mb-10 sm:mb-12">
          <div className="lg:col-span-2">
            <Link href="/" className="inline-flex items-center gap-2.5 mb-5">
              <div className="w-9 h-9 rounded-full bg-white/15 flex items-center justify-center shrink-0">
                <TreeLogoIcon className="w-5 h-5" />
              </div>
              <span className="font-display font-bold text-lg text-white tracking-tight">
                Rodoslov
              </span>
            </Link>
            <p className="text-sm text-white/60 leading-relaxed max-w-xs mb-6">
              {t('tagline')}
            </p>
            <Link
              href="/donate"
              className="inline-flex items-center gap-2 px-5 py-2.5 bg-gold text-white text-sm font-semibold rounded-full hover:bg-gold-light transition-colors"
            >
              <HeartIcon className="w-4 h-4" />
              {t('madeWith')}
            </Link>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 gap-8 lg:contents">
            {footerLinks.map((group) => (
              <div key={group.title}>
                <h4 className="font-display font-semibold text-white text-sm mb-4 tracking-wide">
                  {group.title}
                </h4>
                <ul className="space-y-3">
                  {group.items.map((link) => (
                    <li key={`${link.href}-${link.label}`}>
                      <Link
                        href={link.href}
                        className="text-sm text-white/55 hover:text-white transition-colors"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="border-t border-white/10 pt-6 sm:pt-8 flex flex-col sm:flex-row items-center justify-between gap-2 sm:gap-3">
          <p className="text-xs text-white/35 text-center sm:text-left">
            © {currentYear} Rodoslov. {t('copyright')}
          </p>
          <p className="text-xs text-white/35">{t('madeBy')}</p>
        </div>
      </div>
    </footer>
  );
}
