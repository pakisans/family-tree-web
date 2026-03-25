import { getTranslations } from 'next-intl/server';
import NextLink from 'next/link';
import { Link } from '@/i18n/navigation';
import { buildHowToUseMetadata } from '@/lib/seo/metadata';
import { buildBreadcrumbJsonLd, jsonLdScript } from '@/lib/seo/structured-data';
import type { Locale } from '@/i18n/routing';
import {
  CheckCircleIcon,
  UsersIcon,
  ShieldCheckIcon,
  LockIcon,
  ChartBarIcon,
} from '@/components/icons';

const BASE_URL = process.env.NEXT_PUBLIC_BASE_URL ?? 'https://rodoslov.rs';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  return buildHowToUseMetadata(locale as Locale);
}

export default async function HowToUsePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'guide' });

  const localePath = locale === 'sr' ? '/kako-koristiti' : '/en/how-to-use';

  const breadcrumb = buildBreadcrumbJsonLd([
    { name: 'Rodoslov', url: `${BASE_URL}${locale === 'sr' ? '/' : '/en/'}` },
    { name: t('pageTitle'), url: `${BASE_URL}${localePath}` },
  ]);

  const howToJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'HowTo',
    name: t('stepsTitle'),
    description: t('heroSubtitle'),
    step: [1, 2, 3, 4, 5, 6, 7].map((n) => ({
      '@type': 'HowToStep',
      name: t(`step${n}Title` as Parameters<typeof t>[0]),
      text: t(`step${n}Desc` as Parameters<typeof t>[0]),
    })),
  };

  const steps = [1, 2, 3, 4, 5, 6, 7].map((n) => ({
    num: t(`step${n}Num` as Parameters<typeof t>[0]),
    title: t(`step${n}Title` as Parameters<typeof t>[0]),
    desc: t(`step${n}Desc` as Parameters<typeof t>[0]),
    detail: t(`step${n}Detail` as Parameters<typeof t>[0]),
  }));

  const roles = [
    {
      icon: <CheckCircleIcon className="w-5 h-5" />,
      bg: 'bg-primary/10 text-primary',
      title: t('roleOwnerTitle'),
      desc: t('roleOwnerDesc'),
      badge: locale === 'sr' ? 'Vlasnik' : 'Owner',
      badgeColor: 'bg-primary/10 text-primary',
    },
    {
      icon: <UsersIcon className="w-5 h-5" />,
      bg: 'bg-gold/15 text-gold',
      title: t('roleEditorTitle'),
      desc: t('roleEditorDesc'),
      badge: locale === 'sr' ? 'Urednik' : 'Editor',
      badgeColor: 'bg-gold/15 text-gold',
    },
    {
      icon: <LockIcon className="w-5 h-5" />,
      bg: 'bg-muted/15 text-muted',
      title: t('roleReadOnlyTitle'),
      desc: t('roleReadOnlyDesc'),
      badge: locale === 'sr' ? 'Čitalac' : 'Read-only',
      badgeColor: 'bg-muted/10 text-muted',
    },
    {
      icon: <ShieldCheckIcon className="w-5 h-5" />,
      bg: 'bg-rose/10 text-rose',
      title: t('roleSuperAdminTitle'),
      desc: t('roleSuperAdminDesc'),
      badge: 'Super Admin',
      badgeColor: 'bg-rose/10 text-rose',
    },
  ];

  const tips = [1, 2, 3, 4, 5, 6].map((n) =>
    t(`tip${n}` as Parameters<typeof t>[0]),
  );

  const stepIcons = [
    <svg
      key="1"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      className="w-6 h-6"
      aria-hidden="true"
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M15.75 6a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0zM4.501 20.118a7.5 7.5 0 0114.998 0A17.933 17.933 0 0112 21.75c-2.676 0-5.216-.584-7.499-1.632z"
      />
    </svg>,
    <svg
      key="2"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      className="w-6 h-6"
      aria-hidden="true"
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M2.25 12l8.954-8.955c.44-.439 1.152-.439 1.591 0L21.75 12M4.5 9.75v10.125c0 .621.504 1.125 1.125 1.125H9.75v-4.875c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125V21h4.125c.621 0 1.125-.504 1.125-1.125V9.75M8.25 21h8.25"
      />
    </svg>,
    <svg
      key="3"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      className="w-6 h-6"
      aria-hidden="true"
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M19 7.5v3m0 0v3m0-3h3m-3 0h-3m-2.25-4.125a3.375 3.375 0 11-6.75 0 3.375 3.375 0 016.75 0zM4 19.235v-.11a6.375 6.375 0 0112.75 0v.109A12.318 12.318 0 0110.374 21c-2.331 0-4.512-.645-6.374-1.766z"
      />
    </svg>,
    <svg
      key="4"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      className="w-6 h-6"
      aria-hidden="true"
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M7.5 21L3 16.5m0 0L7.5 12M3 16.5h13.5m0-13.5L21 7.5m0 0L16.5 12M21 7.5H7.5"
      />
    </svg>,
    <svg
      key="5"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      className="w-6 h-6"
      aria-hidden="true"
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12z"
      />
    </svg>,
    <svg
      key="6"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      className="w-6 h-6"
      aria-hidden="true"
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M18 7.5v3m0 0v3m0-3h3m-3 0h-3M13.5 4.5a4.5 4.5 0 11-9 0 4.5 4.5 0 019 0zM3 19.5a9 9 0 0115-6.708"
      />
    </svg>,
    <ChartBarIcon key="7" className="w-6 h-6" />,
  ];

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: jsonLdScript(breadcrumb) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: jsonLdScript(howToJsonLd) }}
      />

      <main>
        <section className="relative bg-primary-dark text-white overflow-hidden">
          <div
            className="absolute inset-0 pointer-events-none"
            aria-hidden="true"
          >
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-primary-light/20 via-transparent to-transparent" />
            <div className="absolute bottom-0 right-0 w-96 h-96 rounded-full bg-gold/5 blur-3xl translate-x-1/3 translate-y-1/3" />
          </div>

          <div className="relative max-w-7xl 2xl:max-w-screen-2xl mx-auto px-4 sm:px-6 lg:px-8 2xl:px-12 py-20 lg:py-28">
            <nav
              aria-label="breadcrumb"
              className="flex items-center gap-2 text-sm text-white/45 mb-10"
            >
              <Link href="/" className="hover:text-white/75 transition-colors">
                {t('breadcrumbHome')}
              </Link>
              <span aria-hidden="true">/</span>
              <span className="text-white/75">{t('pageTitle')}</span>
            </nav>

            <div className="max-w-3xl">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 bg-white/8 border border-white/15 rounded-full mb-7">
                <span
                  className="w-1.5 h-1.5 rounded-full bg-gold inline-block"
                  aria-hidden="true"
                />
                <span className="text-xs font-semibold text-white/80 tracking-wider uppercase">
                  {t('badge')}
                </span>
              </div>

              <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold leading-[1.1] mb-6">
                {t('heroTitle')}
              </h1>
              <p className="text-lg sm:text-xl text-white/65 leading-relaxed mb-10 max-w-2xl">
                {t('heroSubtitle')}
              </p>

              <div className="flex flex-wrap gap-3">
                <NextLink
                  href="/app/register"
                  className="px-7 py-3.5 bg-gold text-white text-sm font-semibold rounded-full hover:bg-gold-light transition-all duration-200 shadow-md hover:shadow-lg"
                >
                  {t('ctaRegister')}
                </NextLink>
                <Link
                  href="/families"
                  className="px-7 py-3.5 border-2 border-white/25 text-white text-sm font-semibold rounded-full hover:border-white/50 hover:bg-white/5 transition-all duration-200"
                >
                  {t('ctaExplore')}
                </Link>
              </div>
            </div>
          </div>
        </section>

        <section
          className="py-20 lg:py-28 bg-background"
          aria-labelledby="steps-heading"
        >
          <div className="max-w-7xl 2xl:max-w-screen-2xl mx-auto px-4 sm:px-6 lg:px-8 2xl:px-12">
            <div className="text-center mb-16">
              <span className="text-xs font-bold text-gold tracking-widest uppercase block mb-4">
                {locale === 'sr' ? 'Vodič' : 'Guide'}
              </span>
              <h2
                id="steps-heading"
                className="font-display text-3xl lg:text-4xl font-bold text-foreground mb-4"
              >
                {t('stepsTitle')}
              </h2>
              <p className="text-muted max-w-xl mx-auto leading-relaxed">
                {t('stepsSubtitle')}
              </p>
            </div>

            <div className="space-y-6">
              {steps.map((step, i) => (
                <article
                  key={step.num}
                  className="group bg-card rounded-2xl border border-border hover:border-primary/25 hover:shadow-lg transition-all duration-300 overflow-hidden"
                >
                  <div className="flex flex-col sm:flex-row gap-0">
                    <div className="sm:w-24 lg:w-28 bg-primary/5 flex sm:flex-col items-center justify-start sm:justify-center gap-3 sm:gap-2 px-5 py-4 sm:py-6 shrink-0 border-b sm:border-b-0 sm:border-r border-border">
                      <span className="font-display text-3xl sm:text-4xl font-bold text-primary/25 leading-none">
                        {step.num}
                      </span>
                      <div className="sm:hidden flex-1" />
                      <div className="w-10 h-10 rounded-xl bg-primary/10 text-primary flex items-center justify-center shrink-0">
                        {stepIcons[i]}
                      </div>
                    </div>

                    <div className="flex-1 p-5 sm:p-6 lg:p-8">
                      <h3 className="font-display text-xl lg:text-2xl font-bold text-foreground mb-2 group-hover:text-primary transition-colors">
                        {step.title}
                      </h3>
                      <p className="text-muted leading-relaxed mb-3">
                        {step.desc}
                      </p>
                      <p className="text-sm text-muted/80 leading-relaxed border-l-2 border-primary/20 pl-4">
                        {step.detail}
                      </p>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section
          className="py-20 lg:py-28 bg-card"
          aria-labelledby="visibility-heading"
        >
          <div className="max-w-7xl 2xl:max-w-screen-2xl mx-auto px-4 sm:px-6 lg:px-8 2xl:px-12">
            <div className="text-center mb-14">
              <span className="text-xs font-bold text-gold tracking-widest uppercase block mb-4">
                {locale === 'sr' ? 'Vidljivost' : 'Visibility'}
              </span>
              <h2
                id="visibility-heading"
                className="font-display text-3xl lg:text-4xl font-bold text-foreground mb-4"
              >
                {t('visibilityTitle')}
              </h2>
              <p className="text-muted max-w-xl mx-auto leading-relaxed">
                {t('visibilitySubtitle')}
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
              <div className="bg-background rounded-2xl border-2 border-primary/20 p-8 relative overflow-hidden">
                <div className="absolute top-4 right-4">
                  <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-primary/10 text-primary">
                    {t('publicBadge')}
                  </span>
                </div>
                <div className="w-12 h-12 rounded-xl bg-primary/10 text-primary flex items-center justify-center mb-5">
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.75"
                    className="w-6 h-6"
                    aria-hidden="true"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M12 21a9.004 9.004 0 008.716-6.747M12 21a9.004 9.004 0 01-8.716-6.747M12 21c2.485 0 4.5-4.03 4.5-9S14.485 3 12 3m0 18c-2.485 0-4.5-4.03-4.5-9S9.515 3 12 3m0 0a8.997 8.997 0 017.843 4.582M12 3a8.997 8.997 0 00-7.843 4.582m15.686 0A11.953 11.953 0 0112 10.5c-2.998 0-5.74-1.1-7.843-2.918m15.686 0A8.959 8.959 0 0121 12c0 .778-.099 1.533-.284 2.253m0 0A17.919 17.919 0 0112 16.5c-3.162 0-6.133-.815-8.716-2.247m0 0A9.015 9.015 0 013 12c0-1.605.42-3.113 1.157-4.418"
                    />
                  </svg>
                </div>
                <h3 className="font-display text-xl font-bold text-foreground mb-3">
                  {t('publicLabel')}
                </h3>
                <p className="text-muted text-sm leading-relaxed">
                  {t('publicDesc')}
                </p>
              </div>

              <div className="bg-background rounded-2xl border-2 border-border p-8 relative overflow-hidden">
                <div className="absolute top-4 right-4">
                  <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-muted/10 text-muted">
                    {t('privateBadge')}
                  </span>
                </div>
                <div className="w-12 h-12 rounded-xl bg-muted/10 text-muted flex items-center justify-center mb-5">
                  <LockIcon className="w-6 h-6" />
                </div>
                <h3 className="font-display text-xl font-bold text-foreground mb-3">
                  {t('privateLabel')}
                </h3>
                <p className="text-muted text-sm leading-relaxed">
                  {t('privateDesc')}
                </p>
              </div>
            </div>
          </div>
        </section>

        <section
          className="py-20 lg:py-28 bg-background"
          aria-labelledby="roles-heading"
        >
          <div className="max-w-7xl 2xl:max-w-screen-2xl mx-auto px-4 sm:px-6 lg:px-8 2xl:px-12">
            <div className="text-center mb-14">
              <span className="text-xs font-bold text-gold tracking-widest uppercase block mb-4">
                {locale === 'sr' ? 'Uloge' : 'Roles'}
              </span>
              <h2
                id="roles-heading"
                className="font-display text-3xl lg:text-4xl font-bold text-foreground mb-4"
              >
                {t('rolesTitle')}
              </h2>
              <p className="text-muted max-w-xl mx-auto leading-relaxed">
                {t('rolesSubtitle')}
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5">
              {roles.map((role) => (
                <div
                  key={role.title}
                  className="group bg-card rounded-2xl border border-border hover:border-primary/25 hover:shadow-xl transition-all duration-300 p-6 flex flex-col"
                >
                  <div
                    className={`w-11 h-11 rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300 ${role.bg}`}
                  >
                    {role.icon}
                  </div>
                  <div className="flex items-center gap-2 mb-3">
                    <h3 className="font-display text-lg font-bold text-foreground">
                      {role.title}
                    </h3>
                    <span
                      className={`text-[11px] font-semibold px-2 py-0.5 rounded-full shrink-0 ${role.badgeColor}`}
                    >
                      {role.badge}
                    </span>
                  </div>
                  <p className="text-sm text-muted leading-relaxed flex-1">
                    {role.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section
          className="py-20 lg:py-28 bg-primary/4"
          aria-labelledby="tips-heading"
        >
          <div className="max-w-7xl 2xl:max-w-screen-2xl mx-auto px-4 sm:px-6 lg:px-8 2xl:px-12">
            <div className="text-center mb-14">
              <span className="text-xs font-bold text-gold tracking-widest uppercase block mb-4">
                {locale === 'sr' ? 'Preporuke' : 'Best practices'}
              </span>
              <h2
                id="tips-heading"
                className="font-display text-3xl lg:text-4xl font-bold text-foreground mb-4"
              >
                {t('tipsTitle')}
              </h2>
              <p className="text-muted max-w-xl mx-auto leading-relaxed">
                {t('tipsSubtitle')}
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {tips.map((tip, i) => (
                <div
                  key={i}
                  className="bg-card rounded-2xl border border-border p-6 flex gap-4 hover:border-primary/25 hover:shadow-md transition-all duration-200"
                >
                  <div className="w-8 h-8 rounded-full bg-gold/15 text-gold flex items-center justify-center shrink-0 font-display font-bold text-sm mt-0.5">
                    {i + 1}
                  </div>
                  <p className="text-sm text-muted leading-relaxed">{tip}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="bg-primary-dark py-24">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center">
            <div className="inline-flex items-center justify-center w-14 h-14 rounded-full bg-white/10 mb-7">
              <ChartBarIcon className="w-6 h-6 text-white" />
            </div>

            <h2 className="font-display text-3xl sm:text-4xl font-bold text-white mb-5">
              {t('ctaTitle')}
            </h2>
            <p className="text-white/65 text-lg leading-relaxed mb-10 max-w-2xl mx-auto">
              {t('ctaSubtitle')}
            </p>

            <div className="flex flex-wrap justify-center gap-4">
              <NextLink
                href="/app/register"
                className="px-8 py-4 bg-gold text-white text-sm font-semibold rounded-full hover:bg-gold-light transition-all duration-200 shadow-lg"
              >
                {t('ctaRegister')}
              </NextLink>
              <Link
                href="/families"
                className="px-8 py-4 border-2 border-white/25 text-white text-sm font-semibold rounded-full hover:border-white/50 hover:bg-white/5 transition-all duration-200"
              >
                {t('ctaExplore')}
              </Link>
            </div>
          </div>
        </section>
      </main>
    </>
  );
}
