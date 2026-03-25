import { getTranslations } from 'next-intl/server';
import NextLink from 'next/link';
import { Link } from '@/i18n/navigation';
import { buildDonateMetadata } from '@/lib/seo/metadata';
import { buildBreadcrumbJsonLd, jsonLdScript } from '@/lib/seo/structured-data';
import { DonateForm } from './DonateForm';
import type { Locale } from '@/i18n/routing';

const BASE_URL = process.env.NEXT_PUBLIC_BASE_URL ?? 'https://rodoslov.rs';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  return buildDonateMetadata(locale as Locale);
}

export default async function DonatePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'donate' });

  const localePath = locale === 'sr' ? '/donacije' : '/en/donate';

  const breadcrumb = buildBreadcrumbJsonLd([
    { name: 'Rodoslov', url: `${BASE_URL}${locale === 'sr' ? '/' : '/en/'}` },
    { name: t('pageTitle'), url: `${BASE_URL}${localePath}` },
  ]);

  const impactItems = [
    {
      num: '01',
      title: t('impact1Title'),
      desc: t('impact1Desc'),
      icon: (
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
            d="M5 12h14M5 12a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v4a2 2 0 01-2 2M5 12a2 2 0 00-2 2v4a2 2 0 002 2h14a2 2 0 002-2v-4a2 2 0 00-2-2m-2-4h.01M17 16h.01"
          />
        </svg>
      ),
    },
    {
      num: '02',
      title: t('impact2Title'),
      desc: t('impact2Desc'),
      icon: (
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
            d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4"
          />
        </svg>
      ),
    },
    {
      num: '03',
      title: t('impact3Title'),
      desc: t('impact3Desc'),
      icon: (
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
            d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
          />
        </svg>
      ),
    },
  ];

  const trustItems = [
    {
      title: t('trust1Title'),
      desc: t('trust1Desc'),
      icon: (
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.75"
          className="w-5 h-5"
          aria-hidden="true"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"
          />
        </svg>
      ),
    },
    {
      title: t('trust2Title'),
      desc: t('trust2Desc'),
      icon: (
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.75"
          className="w-5 h-5"
          aria-hidden="true"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.88 9.88l-3.29-3.29m7.532 7.532l3.29 3.29M3 3l3.59 3.59m0 0A9.953 9.953 0 0112 5c4.478 0 8.268 2.943 9.543 7a10.025 10.025 0 01-4.132 5.411m0 0L21 21"
          />
        </svg>
      ),
    },
    {
      title: t('trust3Title'),
      desc: t('trust3Desc'),
      icon: (
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.75"
          className="w-5 h-5"
          aria-hidden="true"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
          />
        </svg>
      ),
    },
  ];

  const faqs = [1, 2, 3, 4].map((n) => ({
    q: t(`faq${n}Q` as Parameters<typeof t>[0]),
    a: t(`faq${n}A` as Parameters<typeof t>[0]),
  }));

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: jsonLdScript(breadcrumb) }}
      />

      <main>
        <section className="relative bg-primary-dark text-white overflow-hidden">
          <div
            className="absolute inset-0 pointer-events-none"
            aria-hidden="true"
          >
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-primary-light/20 via-transparent to-transparent" />
            <div className="absolute bottom-0 left-0 w-80 h-80 rounded-full bg-gold/8 blur-3xl -translate-x-1/3 translate-y-1/3" />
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

            <div className="grid lg:grid-cols-2 gap-16 items-center">
              <div className="max-w-2xl">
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
                <p className="text-lg sm:text-xl text-white/65 leading-relaxed mb-10 max-w-xl">
                  {t('heroSubtitle')}
                </p>

                <div className="flex flex-wrap gap-6">
                  {[
                    {
                      value: '100%',
                      label:
                        locale === 'sr'
                          ? 'ide na projekat'
                          : 'goes to the project',
                    },
                    {
                      value: '€0',
                      label:
                        locale === 'sr'
                          ? 'administrativnih troškova'
                          : 'admin fees',
                    },
                    {
                      value: '∞',
                      label: locale === 'sr' ? 'zahvalnosti' : 'gratitude',
                    },
                  ].map((s) => (
                    <div key={s.label}>
                      <p className="font-display text-2xl font-bold text-gold">
                        {s.value}
                      </p>
                      <p className="text-xs text-white/55 mt-0.5">{s.label}</p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="lg:flex lg:justify-end">
                <DonateForm
                  title={t('ipsFormTitle')}
                  subtitle={t('ipsFormSubtitle')}
                  ctaLabel={t('ipsCtaLabel')}
                  customPlaceholder={t('ipsCustomPlaceholder')}
                  badges={[t('ipsBadge1'), t('ipsBadge2'), t('ipsBadge3')]}
                  modalTitle={t('ipsModalTitle')}
                  modalInstruction={t('ipsModalInstruction')}
                  modalCopyAccount={t('ipsModalCopyAccount')}
                  modalCopied={t('ipsModalCopied')}
                  modalTrustText={t('ipsModalTrustText')}
                />
              </div>
            </div>
          </div>
        </section>

        <section
          className="py-20 lg:py-28 bg-background"
          aria-labelledby="impact-heading"
        >
          <div className="max-w-7xl 2xl:max-w-screen-2xl mx-auto px-4 sm:px-6 lg:px-8 2xl:px-12">
            <div className="text-center mb-16">
              <span className="text-xs font-bold text-gold tracking-widest uppercase block mb-4">
                {locale === 'sr' ? 'Uticaj' : 'Impact'}
              </span>
              <h2
                id="impact-heading"
                className="font-display text-3xl lg:text-4xl font-bold text-foreground mb-4"
              >
                {t('impactTitle')}
              </h2>
              <p className="text-muted max-w-xl mx-auto leading-relaxed">
                {t('impactSubtitle')}
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {impactItems.map((item) => (
                <div
                  key={item.num}
                  className="group bg-card rounded-2xl border border-border hover:border-primary/25 hover:shadow-xl transition-all duration-300 p-8 flex flex-col"
                >
                  <div className="flex items-start gap-4 mb-5">
                    <span className="font-display text-4xl font-bold text-primary/15 leading-none shrink-0">
                      {item.num}
                    </span>
                    <div className="w-11 h-11 rounded-xl bg-primary/10 text-primary flex items-center justify-center shrink-0 group-hover:scale-110 transition-transform duration-300">
                      {item.icon}
                    </div>
                  </div>
                  <h3 className="font-display text-lg font-bold text-foreground mb-2 group-hover:text-primary transition-colors">
                    {item.title}
                  </h3>
                  <p className="text-sm text-muted leading-relaxed flex-1">
                    {item.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section
          className="py-20 lg:py-28 bg-card"
          aria-labelledby="trust-heading"
        >
          <div className="max-w-7xl 2xl:max-w-screen-2xl mx-auto px-4 sm:px-6 lg:px-8 2xl:px-12">
            <div className="text-center mb-14">
              <span className="text-xs font-bold text-gold tracking-widest uppercase block mb-4">
                {locale === 'sr' ? 'Transparentnost' : 'Transparency'}
              </span>
              <h2
                id="trust-heading"
                className="font-display text-3xl lg:text-4xl font-bold text-foreground mb-4"
              >
                {t('trustTitle')}
              </h2>
              <p className="text-muted max-w-xl mx-auto leading-relaxed">
                {t('trustSubtitle')}
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
              {trustItems.map((item) => (
                <div
                  key={item.title}
                  className="flex gap-4 p-6 bg-background rounded-2xl border border-border"
                >
                  <div className="w-10 h-10 rounded-xl bg-primary/10 text-primary flex items-center justify-center shrink-0 mt-0.5">
                    {item.icon}
                  </div>
                  <div>
                    <h3 className="font-semibold text-foreground text-sm mb-1">
                      {item.title}
                    </h3>
                    <p className="text-xs text-muted leading-relaxed">
                      {item.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section
          className="py-20 lg:py-28 bg-background"
          aria-labelledby="faq-heading"
        >
          <div className="max-w-3xl mx-auto px-4 sm:px-6">
            <div className="text-center mb-12">
              <span className="text-xs font-bold text-gold tracking-widest uppercase block mb-4">
                FAQ
              </span>
              <h2
                id="faq-heading"
                className="font-display text-3xl lg:text-4xl font-bold text-foreground"
              >
                {t('faqTitle')}
              </h2>
            </div>

            <div className="space-y-4">
              {faqs.map((faq, i) => (
                <div
                  key={i}
                  className="bg-card rounded-2xl border border-border p-6"
                >
                  <h3 className="font-semibold text-foreground mb-2">
                    {faq.q}
                  </h3>
                  <p className="text-sm text-muted leading-relaxed">{faq.a}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="bg-primary-dark py-24">
          <div className="max-w-3xl mx-auto px-4 sm:px-6 text-center">
            <div className="inline-flex items-center justify-center w-14 h-14 rounded-full bg-gold/20 mb-7">
              <svg
                viewBox="0 0 24 24"
                fill="currentColor"
                className="w-7 h-7 text-gold"
                xmlns="http://www.w3.org/2000/svg"
                aria-hidden="true"
              >
                <path d="M12 21.593c-5.63-5.539-11-10.297-11-14.402 0-3.791 3.068-5.191 5.281-5.191 1.312 0 4.151.501 5.719 4.457 1.59-3.968 4.464-4.447 5.726-4.447 2.54 0 5.274 1.621 5.274 5.181 0 4.069-5.136 8.625-11 14.402z" />
              </svg>
            </div>

            <h2 className="font-display text-3xl sm:text-4xl font-bold text-white mb-5">
              {t('thankYouTitle')}
            </h2>
            <p className="text-white/65 text-lg leading-relaxed mb-10 max-w-2xl mx-auto">
              {t('thankYouText')}
            </p>

            <div className="flex flex-wrap justify-center gap-4">
              <NextLink
                href="/app/register"
                className="px-8 py-4 bg-gold text-white text-sm font-semibold rounded-full hover:bg-gold-light transition-all duration-200 shadow-lg"
              >
                {locale === 'sr'
                  ? 'Registrujte se besplatno'
                  : 'Sign up for free'}
              </NextLink>
              <a
                href={`mailto:${t('ctaEmail')}`}
                className="px-8 py-4 border-2 border-white/25 text-white text-sm font-semibold rounded-full hover:border-white/50 hover:bg-white/5 transition-all duration-200"
              >
                {t('ctaEmail')}
              </a>
            </div>
          </div>
        </section>
      </main>
    </>
  );
}
