/**
 * About page — Server Component.
 * Full bilingual (sr/en), SEO-complete with FAQPage JSON-LD for rich snippets.
 */

import { getTranslations } from 'next-intl/server';
import NextLink from 'next/link';
import { Link } from '@/i18n/navigation';
import { buildAboutMetadata } from '@/lib/seo/metadata';
import {
  buildOrganizationJsonLd,
  buildBreadcrumbJsonLd,
  jsonLdScript,
} from '@/lib/seo/structured-data';
import type { Locale } from '@/i18n/routing';
import {
  CheckCircleIcon,
  UsersIcon,
  ShieldCheckIcon,
  HeartIcon,
  EnvelopeIcon,
  ChevronDownIcon,
} from '@/components/icons';

const BASE_URL = process.env.NEXT_PUBLIC_BASE_URL ?? 'https://rodoslov.rs';

// ─── Page ───────────────────────────────────────────────────────────────────────

export default async function AboutPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'about' });

  // ── JSON-LD ──────────────────────────────────────────────────────────────────
  const localePath = locale === 'sr' ? '/o-projektu' : '/en/about';

  const breadcrumb = buildBreadcrumbJsonLd([
    { name: 'Rodoslov', url: `${BASE_URL}${locale === 'sr' ? '/' : '/en/'}` },
    { name: t('pageTitle'), url: `${BASE_URL}${localePath}` },
  ]);

  const faqJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: [1, 2, 3, 4, 5, 6].map((n) => ({
      '@type': 'Question',
      name: t(`faq${n}Q` as Parameters<typeof t>[0]),
      acceptedAnswer: {
        '@type': 'Answer',
        text: t(`faq${n}A` as Parameters<typeof t>[0]),
      },
    })),
  };

  const webPageJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    name: t('pageTitle'),
    description: t('pageDescription'),
    url: `${BASE_URL}${localePath}`,
    inLanguage: locale === 'sr' ? 'sr' : 'en',
    isPartOf: { '@type': 'WebSite', url: BASE_URL },
  };

  // ── Data ─────────────────────────────────────────────────────────────────────

  const stats = [
    { value: t('stat1Value'), label: t('stat1Label') },
    { value: t('stat2Value'), label: t('stat2Label') },
    { value: t('stat3Value'), label: t('stat3Label') },
    { value: t('stat4Value'), label: t('stat4Label') },
  ];

  const steps = [
    { num: '01', title: t('step1Title'), desc: t('step1Desc') },
    { num: '02', title: t('step2Title'), desc: t('step2Desc') },
    { num: '03', title: t('step3Title'), desc: t('step3Desc') },
    { num: '04', title: t('step4Title'), desc: t('step4Desc') },
  ];

  const values = [
    { icon: <CheckCircleIcon className="w-6 h-6" />, bg: 'bg-primary/10 text-primary', title: t('value1Title'), desc: t('value1Desc') },
    { icon: <UsersIcon className="w-6 h-6" />, bg: 'bg-gold/15 text-gold', title: t('value2Title'), desc: t('value2Desc') },
    { icon: <ShieldCheckIcon className="w-6 h-6" />, bg: 'bg-rose/10 text-rose', title: t('value3Title'), desc: t('value3Desc') },
  ];

  const faqs: Array<{ q: string; a: string }> = [1, 2, 3, 4, 5, 6].map((n) => ({
    q: t(`faq${n}Q` as Parameters<typeof t>[0]),
    a: t(`faq${n}A` as Parameters<typeof t>[0]),
  }));

  return (
    <>
      {/* JSON-LD */}
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdScript(breadcrumb) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdScript(buildOrganizationJsonLd()) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdScript(faqJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdScript(webPageJsonLd) }} />

      <main>

        {/* ── Hero ─────────────────────────────────────────────────────────── */}
        <section className="relative bg-primary-dark text-white overflow-hidden">
          {/* Decorative background */}
          <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-primary-light/20 via-transparent to-transparent" />
            <div className="absolute bottom-0 left-0 w-96 h-96 rounded-full bg-gold/5 blur-3xl -translate-x-1/2 translate-y-1/2" />
          </div>

          <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-28">
            {/* Breadcrumb */}
            <nav aria-label="breadcrumb" className="flex items-center gap-2 text-sm text-white/45 mb-10">
              <Link href="/" className="hover:text-white/75 transition-colors">{t('breadcrumbHome')}</Link>
              <span aria-hidden="true">/</span>
              <span className="text-white/75">{t('pageTitle')}</span>
            </nav>

            <div className="max-w-3xl">
              {/* Badge */}
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 bg-white/8 border border-white/15 rounded-full mb-7">
                <span className="w-1.5 h-1.5 rounded-full bg-gold inline-block" aria-hidden="true" />
                <span className="text-xs font-semibold text-white/80 tracking-wider uppercase">
                  {locale === 'sr' ? 'O projektu' : 'About the project'}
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
                  {t('heroCta')}
                </NextLink>
                <Link
                  href="/families"
                  className="px-7 py-3.5 border-2 border-white/25 text-white text-sm font-semibold rounded-full hover:border-white/50 hover:bg-white/5 transition-all duration-200"
                >
                  {t('heroCtaSecondary')}
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* ── Mission ──────────────────────────────────────────────────────── */}
        <section className="py-20 lg:py-28 bg-background">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-start">

              {/* Text column */}
              <div>
                <span className="text-xs font-bold text-gold tracking-widest uppercase block mb-4">
                  {locale === 'sr' ? 'Misija' : 'Mission'}
                </span>
                <h2 className="font-display text-3xl lg:text-4xl font-bold text-foreground mb-8 leading-tight">
                  {t('missionTitle')}
                </h2>
                <div className="space-y-5 text-muted leading-relaxed">
                  <p>{t('missionText1')}</p>
                  <p>{t('missionText2')}</p>
                  <p>{t('missionText3')}</p>
                </div>
              </div>

              {/* Quote + visual column */}
              <div className="space-y-6">
                {/* Pull quote */}
                <blockquote className="relative bg-primary-dark text-white rounded-2xl p-8 overflow-hidden">
                  <div className="absolute top-4 left-6 text-7xl font-display text-white/10 leading-none select-none" aria-hidden="true">&ldquo;</div>
                  <p className="relative font-display text-xl lg:text-2xl font-medium leading-snug mb-5 pt-4">
                    {t('missionQuote')}
                  </p>
                  <footer className="flex items-center gap-3">
                    <div className="w-8 h-px bg-gold/60" />
                    <cite className="text-sm text-white/55 not-italic">{t('missionQuoteAuthor')}</cite>
                  </footer>
                  <div className="absolute bottom-0 right-0 w-32 h-32 rounded-full bg-gold/8 blur-2xl" aria-hidden="true" />
                </blockquote>

                {/* Small value pills */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  {values.map((v) => (
                    <div key={v.title} className="flex items-center gap-3 p-4 bg-card rounded-xl border border-border">
                      <div className={`w-9 h-9 rounded-lg flex items-center justify-center shrink-0 ${v.bg}`}>
                        {v.icon}
                      </div>
                      <span className="text-sm font-semibold text-foreground">{v.title}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ── Stats strip ──────────────────────────────────────────────────── */}
        <section className="bg-primary py-12" aria-label={t('statsTitle')}>
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 sm:gap-4">
              {stats.map((stat, i) => (
                <div
                  key={stat.label}
                  className={`text-center ${i < stats.length - 1 ? 'sm:border-r sm:border-white/15' : ''}`}
                >
                  <div className="font-display text-3xl sm:text-4xl font-bold text-gold mb-1.5">{stat.value}</div>
                  <div className="text-xs sm:text-sm text-white/65 font-medium">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── How it works ─────────────────────────────────────────────────── */}
        <section className="py-20 lg:py-28 bg-card">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <span className="text-xs font-bold text-gold tracking-widest uppercase block mb-4">
                {locale === 'sr' ? 'Proces' : 'Process'}
              </span>
              <h2 className="font-display text-3xl lg:text-4xl font-bold text-foreground mb-4">{t('howTitle')}</h2>
              <p className="text-muted max-w-xl mx-auto leading-relaxed">{t('howSubtitle')}</p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {steps.map((step, i) => (
                <div key={step.num} className="relative group">
                  {/* Connector line */}
                  {i < steps.length - 1 && (
                    <div className="hidden lg:block absolute top-7 left-[calc(100%-1rem)] w-[calc(100%-1.5rem)] h-px bg-border z-0" aria-hidden="true" />
                  )}

                  <div className="relative bg-background rounded-2xl border border-border p-6 hover:border-primary/25 hover:shadow-lg transition-all duration-300 z-10">
                    {/* Step number */}
                    <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-primary text-white font-display font-bold text-lg mb-5 shadow-md">
                      {step.num}
                    </div>

                    <h3 className="font-display text-lg font-bold text-foreground mb-3">{step.title}</h3>
                    <p className="text-sm text-muted leading-relaxed">{step.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── Values ───────────────────────────────────────────────────────── */}
        <section className="py-20 lg:py-28 bg-background">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <span className="text-xs font-bold text-gold tracking-widest uppercase block mb-4">
                {locale === 'sr' ? 'Načela' : 'Values'}
              </span>
              <h2 className="font-display text-3xl lg:text-4xl font-bold text-foreground mb-4">{t('valuesTitle')}</h2>
              <p className="text-muted max-w-xl mx-auto leading-relaxed">{t('valuesSubtitle')}</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {values.map((v) => (
                <div key={v.title} className="group p-8 bg-card rounded-2xl border border-border hover:border-primary/25 hover:shadow-xl transition-all duration-300">
                  <div className={`w-14 h-14 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300 ${v.bg}`}>
                    {v.icon}
                  </div>
                  <h3 className="font-display text-xl font-bold text-foreground mb-3">{v.title}</h3>
                  <p className="text-muted text-sm leading-relaxed">{v.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── FAQ ──────────────────────────────────────────────────────────── */}
        <section className="py-20 lg:py-28 bg-card" id="faq">
          <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-14">
              <span className="text-xs font-bold text-gold tracking-widest uppercase block mb-4">FAQ</span>
              <h2 className="font-display text-3xl lg:text-4xl font-bold text-foreground mb-4">{t('faqTitle')}</h2>
              <p className="text-muted leading-relaxed">{t('faqSubtitle')}</p>
            </div>

            <div className="space-y-3">
              {faqs.map((faq, i) => (
                <details
                  key={i}
                  className="group bg-background rounded-2xl border border-border overflow-hidden transition-all duration-200 open:border-primary/25 open:shadow-md"
                >
                  <summary className="flex items-center justify-between gap-4 p-6 cursor-pointer list-none select-none hover:bg-primary/3 transition-colors">
                    <h3 className="font-semibold text-foreground text-sm sm:text-base leading-snug">
                      {faq.q}
                    </h3>
                    {/* Chevron */}
                    <span className="shrink-0 w-6 h-6 rounded-full border border-border flex items-center justify-center transition-all duration-200 group-open:bg-primary group-open:border-primary" aria-hidden="true">
                      <ChevronDownIcon className="w-3 h-3 text-muted group-open:text-white transition-all duration-200 group-open:rotate-180" />
                    </span>
                  </summary>
                  <div className="px-6 pb-6 pt-0">
                    <div className="w-full h-px bg-border mb-4" />
                    <p className="text-sm text-muted leading-relaxed">{faq.a}</p>
                  </div>
                </details>
              ))}
            </div>
          </div>
        </section>

        {/* ── Contact strip ────────────────────────────────────────────────── */}
        <section className="py-14 bg-primary/5 border-y border-border">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col sm:flex-row items-center justify-between gap-6">
              <div>
                <h3 className="font-display text-xl font-bold text-foreground mb-1">{t('contactTitle')}</h3>
                <p className="text-sm text-muted">{t('contactDesc')}</p>
              </div>
              <a
                href={`mailto:${t('contactEmail')}`}
                className="inline-flex items-center gap-2.5 px-6 py-3 bg-primary text-white text-sm font-semibold rounded-full hover:bg-primary-dark transition-all duration-200 shadow-md hover:shadow-lg shrink-0"
              >
                <EnvelopeIcon className="w-5 h-5" />
                {t('contactEmail')}
              </a>
            </div>
          </div>
        </section>

        {/* ── CTA ──────────────────────────────────────────────────────────── */}
        <section className="bg-primary-dark py-24">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center">
            {/* Icon */}
            <div className="inline-flex items-center justify-center w-14 h-14 rounded-full bg-white/10 mb-7">
              <HeartIcon className="w-4 h-4" />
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
                href="/donate"
                className="px-8 py-4 border-2 border-white/25 text-white text-sm font-semibold rounded-full hover:border-white/50 hover:bg-white/5 transition-all duration-200"
              >
                {t('ctaDonate')}
              </Link>
            </div>
          </div>
        </section>

      </main>
    </>
  );
}
