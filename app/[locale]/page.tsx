import { getTranslations } from 'next-intl/server';
import NextLink from 'next/link';
import { Link } from '@/i18n/navigation';
import { buildHomeMetadata } from '@/lib/seo/metadata';
import {
  buildOrganizationJsonLd,
  buildWebSiteJsonLd,
  jsonLdScript,
} from '@/lib/seo/structured-data';
import type { Locale } from '@/i18n/routing';
import {
  HeartIcon,
  SearchIcon,
  UserGroupIcon,
  BookOpenIcon,
} from '@/components/icons';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  return buildHomeMetadata(locale as Locale);
}

function TreeIllustration() {
  return (
    <svg
      viewBox="0 0 400 520"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="w-full max-w-lg mx-auto"
      aria-hidden="true"
    >
      <rect
        x="196"
        y="310"
        width="8"
        height="175"
        rx="4"
        fill="#2D4739"
        fillOpacity="0.25"
      />
      <path
        d="M200 390 Q155 365 118 322"
        stroke="#2D4739"
        strokeWidth="6"
        strokeLinecap="round"
        fillOpacity="0"
        opacity="0.3"
      />
      <path
        d="M200 390 Q245 365 282 322"
        stroke="#2D4739"
        strokeWidth="6"
        strokeLinecap="round"
        fillOpacity="0"
        opacity="0.3"
      />
      <path
        d="M118 322 Q82 294 62 258"
        stroke="#2D4739"
        strokeWidth="4.5"
        strokeLinecap="round"
        fillOpacity="0"
        opacity="0.25"
      />
      <path
        d="M118 322 Q122 285 132 248"
        stroke="#2D4739"
        strokeWidth="4.5"
        strokeLinecap="round"
        fillOpacity="0"
        opacity="0.25"
      />
      <path
        d="M282 322 Q298 285 308 248"
        stroke="#2D4739"
        strokeWidth="4.5"
        strokeLinecap="round"
        fillOpacity="0"
        opacity="0.25"
      />
      <path
        d="M282 322 Q318 294 338 258"
        stroke="#2D4739"
        strokeWidth="4.5"
        strokeLinecap="round"
        fillOpacity="0"
        opacity="0.25"
      />
      <path
        d="M200 310 L200 248"
        stroke="#2D4739"
        strokeWidth="5.5"
        strokeLinecap="round"
        fillOpacity="0"
        opacity="0.28"
      />
      <path
        d="M200 248 Q178 224 164 198"
        stroke="#2D4739"
        strokeWidth="3.5"
        strokeLinecap="round"
        fillOpacity="0"
        opacity="0.22"
      />
      <path
        d="M200 248 Q222 224 236 198"
        stroke="#2D4739"
        strokeWidth="3.5"
        strokeLinecap="round"
        fillOpacity="0"
        opacity="0.22"
      />
      <path
        d="M200 198 L200 152"
        stroke="#2D4739"
        strokeWidth="3"
        strokeLinecap="round"
        fillOpacity="0"
        opacity="0.18"
      />
      <circle cx="200" cy="490" r="22" fill="#2D4739" fillOpacity="0.12" />
      <circle cx="200" cy="490" r="16" fill="#2D4739" fillOpacity="0.85" />
      <circle cx="200" cy="490" r="8" fill="white" fillOpacity="0.35" />
      <circle cx="200" cy="400" r="14" fill="#2D4739" fillOpacity="0.8" />
      <circle cx="118" cy="330" r="14" fill="#2D4739" fillOpacity="0.75" />
      <circle cx="282" cy="330" r="14" fill="#2D4739" fillOpacity="0.75" />
      <circle cx="62" cy="265" r="12" fill="#B8965A" fillOpacity="0.8" />
      <circle cx="132" cy="256" r="12" fill="#B8965A" fillOpacity="0.8" />
      <circle cx="308" cy="256" r="12" fill="#B8965A" fillOpacity="0.8" />
      <circle cx="338" cy="265" r="12" fill="#B8965A" fillOpacity="0.8" />
      <circle cx="200" cy="256" r="12" fill="#B8965A" fillOpacity="0.7" />
      <circle cx="164" cy="205" r="10" fill="#B8965A" fillOpacity="0.65" />
      <circle cx="236" cy="205" r="10" fill="#B8965A" fillOpacity="0.65" />
      <circle cx="34" cy="196" r="9" fill="#D4B07A" fillOpacity="0.65" />
      <circle cx="76" cy="192" r="9" fill="#D4B07A" fillOpacity="0.65" />
      <circle cx="110" cy="186" r="9" fill="#D4B07A" fillOpacity="0.6" />
      <circle cx="152" cy="184" r="9" fill="#D4B07A" fillOpacity="0.6" />
      <circle cx="200" cy="158" r="9" fill="#D4B07A" fillOpacity="0.6" />
      <circle cx="288" cy="186" r="9" fill="#D4B07A" fillOpacity="0.6" />
      <circle cx="328" cy="184" r="9" fill="#D4B07A" fillOpacity="0.6" />
      <circle cx="366" cy="196" r="9" fill="#D4B07A" fillOpacity="0.6" />
    </svg>
  );
}

export default async function HomePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'home' });

  const stats = [
    { value: t('stat1Value'), label: t('stat1Label') },
    { value: t('stat2Value'), label: t('stat2Label') },
    { value: t('stat3Value'), label: t('stat3Label') },
  ];

  const features = [
    {
      iconBg: 'bg-primary/10 text-primary',
      title: t('feature1Title'),
      description: t('feature1Desc'),
      icon: <SearchIcon className="w-6 h-6" />,
    },
    {
      iconBg: 'bg-gold/15 text-gold',
      title: t('feature2Title'),
      description: t('feature2Desc'),
      icon: <UserGroupIcon className="w-6 h-6" />,
    },
    {
      iconBg: 'bg-rose/10 text-rose',
      title: t('feature3Title'),
      description: t('feature3Desc'),
      icon: <BookOpenIcon className="w-6 h-6" />,
    },
  ];

  const trustPills = [
    t('trustPill1'),
    t('trustPill2'),
    t('trustPill3'),
    t('trustPill4'),
  ];

  const donationAmounts = ['500 RSD', '1.000 RSD', '2.000 RSD', '5.000 RSD'];

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: jsonLdScript(buildOrganizationJsonLd()),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: jsonLdScript(buildWebSiteJsonLd()) }}
      />

      <main>
        <section className="relative overflow-hidden bg-background">
          <div
            className="absolute inset-0 pointer-events-none"
            aria-hidden="true"
          >
            <div className="absolute right-0 top-0 w-1/2 h-full bg-linear-to-l from-primary/5 to-transparent" />
            <div className="absolute right-[10%] top-1/2 -translate-y-1/2 w-125 h-125 rounded-full bg-gold/5 blur-3xl" />
          </div>
          <div className="relative max-w-7xl 2xl:max-w-screen-2xl mx-auto px-4 sm:px-6 lg:px-8 2xl:px-12 py-20 lg:py-32 2xl:py-44">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 2xl:gap-28 items-center">
              <div>
                <div className="inline-flex items-center gap-2 px-3.5 py-1.5 bg-primary/8 border border-primary/15 rounded-full mb-7">
                  <span className="w-1.5 h-1.5 rounded-full bg-gold inline-block" />
                  <span className="text-xs font-semibold text-primary tracking-wider uppercase">
                    {t('badge')}
                  </span>
                </div>
                <h1 className="font-display text-5xl lg:text-6xl xl:text-[4.25rem] 2xl:text-[5.25rem] font-bold text-foreground leading-[1.1] mb-6">
                  {t('heroTitle').replace(t('heroTitleHighlight'), '')}
                  <br />
                  <span className="text-primary">
                    {t('heroTitleHighlight')}
                  </span>
                </h1>
                <p className="text-lg text-muted leading-relaxed mb-10 max-w-md">
                  {t('heroSubtitle')}
                </p>
                <div className="flex flex-wrap gap-3 mb-10">
                  <Link
                    href="/families"
                    className="px-7 py-3.5 bg-primary text-white text-sm font-semibold rounded-full hover:bg-primary-dark transition-all duration-200 shadow-md hover:shadow-lg"
                  >
                    {t('ctaExplore')}
                  </Link>
                  <NextLink
                    href="/app/register"
                    className="px-7 py-3.5 border-2 border-primary text-primary text-sm font-semibold rounded-full hover:bg-primary hover:text-white transition-all duration-200"
                  >
                    {t('ctaRegister')}
                  </NextLink>
                </div>
                <div className="flex flex-wrap gap-2">
                  {trustPills.map((pill) => (
                    <span
                      key={pill}
                      className="inline-flex items-center gap-1.5 px-3 py-1 bg-card border border-border rounded-full text-xs font-medium text-muted"
                    >
                      <span className="w-1.5 h-1.5 rounded-full bg-gold/70 shrink-0" />
                      {pill}
                    </span>
                  ))}
                </div>
              </div>
              <div className="relative flex justify-center lg:justify-end">
                <div className="relative w-full max-w-120">
                  <div className="absolute inset-0 rounded-full bg-primary/4 blur-2xl scale-75" />
                  <TreeIllustration />
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="bg-primary py-12 2xl:py-16">
          <div className="max-w-7xl 2xl:max-w-screen-2xl mx-auto px-4 sm:px-6 lg:px-8 2xl:px-12">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 sm:gap-4 2xl:gap-12">
              {stats.map((stat, i) => (
                <div
                  key={stat.label}
                  className={`text-center ${i < stats.length - 1 ? 'sm:border-r sm:border-white/15' : ''}`}
                >
                  <div className="font-display text-4xl font-bold text-gold mb-1.5">
                    {stat.value}
                  </div>
                  <div className="text-sm text-white/65 font-medium">
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="py-24 2xl:py-32 bg-background">
          <div className="max-w-7xl 2xl:max-w-screen-2xl mx-auto px-4 sm:px-6 lg:px-8 2xl:px-12">
            <div className="text-center mb-16">
              <span className="text-xs font-bold text-gold tracking-widest uppercase">
                Features
              </span>
              <h2 className="font-display text-4xl 2xl:text-5xl font-bold text-foreground mt-3 mb-4">
                {t('featuresTitle')}
              </h2>
              <p className="text-muted max-w-xl 2xl:max-w-2xl mx-auto leading-relaxed 2xl:text-lg">
                {t('featuresSubtitle')}
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 2xl:gap-8">
              {features.map((f) => (
                <div
                  key={f.title}
                  className="group p-8 bg-card rounded-2xl border border-border hover:border-primary/25 hover:shadow-xl transition-all duration-300"
                >
                  <div
                    className={`w-12 h-12 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300 ${f.iconBg}`}
                  >
                    {f.icon}
                  </div>
                  <h3 className="font-display text-xl font-bold text-foreground mb-3">
                    {f.title}
                  </h3>
                  <p className="text-muted text-sm leading-relaxed">
                    {f.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="bg-primary-dark py-20">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center">
            <h2 className="font-display text-4xl font-bold text-white mb-5">
              {t('ctaBannerTitle')}
            </h2>
            <p className="text-white/65 text-lg leading-relaxed mb-10 max-w-2xl mx-auto">
              {t('ctaBannerSubtitle')}
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <NextLink
                href="/app/register"
                className="px-8 py-4 bg-gold text-white text-sm font-semibold rounded-full hover:bg-gold-light transition-all duration-200 shadow-lg"
              >
                {t('ctaRegisterFree')}
              </NextLink>
              <Link
                href="/families"
                className="px-8 py-4 border-2 border-white/30 text-white text-sm font-semibold rounded-full hover:border-white/60 transition-all duration-200"
              >
                {t('ctaBrowse')}
              </Link>
            </div>
          </div>
        </section>

        <section className="py-24 bg-card" id="donate">
          <div className="max-w-3xl mx-auto px-4 sm:px-6 text-center">
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-rose/10 mb-7">
              <HeartIcon className="w-7 h-7 text-rose" />
            </div>
            <span className="text-xs font-bold text-gold tracking-widest uppercase mb-4 block">
              Support
            </span>
            <h2 className="font-display text-4xl font-bold text-foreground mb-5">
              {t('donationsTitle')}
            </h2>
            <p className="text-muted text-lg leading-relaxed mb-10 max-w-2xl mx-auto">
              {t('donationsSubtitle')}
            </p>
            <div className="flex flex-wrap justify-center gap-3 mb-10">
              {donationAmounts.map((amount) => (
                <button
                  key={amount}
                  className="cursor-pointer px-6 py-2.5 border-2 border-border rounded-full text-sm font-semibold text-foreground hover:border-primary hover:text-primary transition-all duration-200"
                >
                  {amount}
                </button>
              ))}
            </div>
            <Link
              href="/donate"
              className="inline-flex items-center gap-2 px-9 py-4 bg-rose text-white font-semibold rounded-full hover:opacity-90 transition-opacity text-sm shadow-lg"
            >
              <HeartIcon className="w-4 h-4" />
              {t('donateButton')}
            </Link>
            <p className="mt-5 text-xs text-muted">{t('donateThanks')}</p>
          </div>
        </section>
      </main>
    </>
  );
}
