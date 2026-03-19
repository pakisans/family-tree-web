/**
 * Centralized metadata builders for Next.js generateMetadata().
 * All public pages use these to produce consistent, SEO-complete metadata.
 *
 * URL rules:
 * - Serbian (default): no locale prefix — /porodice, /porodice/[slug], etc.
 * - English: /en prefix — /en/families, /en/families/[slug], etc.
 */

import type { Metadata } from 'next';
import { locales, defaultLocale } from '@/i18n/routing';
import type { Locale } from '@/i18n/routing';

const BASE_URL = process.env.NEXT_PUBLIC_BASE_URL ?? 'https://rodoslov.rs';
const SITE_NAME = 'Rodoslov';

const LOCALE_LABELS: Record<Locale, string> = {
  sr: 'sr_RS',
  en: 'en_US',
};

/** Build an absolute URL for a locale-specific path. Default locale (sr) has no prefix. */
function buildUrl(localePath: string, locale: Locale): string {
  if (locale === defaultLocale) return `${BASE_URL}${localePath}`;
  return `${BASE_URL}/${locale}${localePath}`;
}

interface MetaOptions {
  locale: Locale;
  title: string;
  description: string;
  /**
   * Localized path per locale, without locale prefix.
   * e.g. { sr: '/porodice', en: '/families' }
   */
  paths: Record<Locale, string>;
  image?: string;
  noIndex?: boolean;
}

export function buildMetadata(options: MetaOptions): Metadata {
  const { locale, title, description, paths, noIndex } = options;
  const image = options.image ?? `${BASE_URL}/og-default.png`;

  const canonicalUrl = buildUrl(paths[locale], locale);
  const altLocale: Locale = locale === 'sr' ? 'en' : 'sr';

  const languages: Record<string, string> = {};
  for (const l of locales) {
    languages[l] = buildUrl(paths[l], l);
  }
  // x-default points to the default language (sr, no prefix)
  languages['x-default'] = buildUrl(paths[defaultLocale], defaultLocale);

  return {
    title: `${title} | ${SITE_NAME}`,
    description,
    metadataBase: new URL(BASE_URL),
    alternates: {
      canonical: canonicalUrl,
      languages,
    },
    openGraph: {
      title: `${title} | ${SITE_NAME}`,
      description,
      url: canonicalUrl,
      siteName: SITE_NAME,
      locale: LOCALE_LABELS[locale],
      alternateLocale: LOCALE_LABELS[altLocale],
      type: 'website',
      images: [{ url: image, width: 1200, height: 630, alt: title }],
    },
    twitter: {
      card: 'summary_large_image',
      title: `${title} | ${SITE_NAME}`,
      description,
      images: [image],
    },
    robots: noIndex
      ? { index: false, follow: false }
      : { index: true, follow: true, googleBot: { index: true, follow: true } },
  };
}

export function buildHomeMetadata(locale: Locale): Metadata {
  const titles: Record<Locale, string> = {
    sr: 'Čuvajte priču vaše porodice',
    en: "Preserve your family's story",
  };
  const descriptions: Record<Locale, string> = {
    sr: 'Istražujte, beležite i delite bogatu istoriju vaše porodice kroz generacije.',
    en: 'Explore, document and share the rich history of your family across generations.',
  };
  return buildMetadata({
    locale,
    title: titles[locale],
    description: descriptions[locale],
    paths: { sr: '/', en: '/' },
  });
}

export function buildFamiliesMetadata(locale: Locale): Metadata {
  const titles: Record<Locale, string> = {
    sr: 'Javne porodice',
    en: 'Public families',
  };
  const descriptions: Record<Locale, string> = {
    sr: 'Istražujte javno dostupna porodična stabla.',
    en: 'Explore publicly available family trees.',
  };
  return buildMetadata({
    locale,
    title: titles[locale],
    description: descriptions[locale],
    paths: { sr: '/porodice', en: '/families' },
  });
}

export function buildFamilyMetadata(
  locale: Locale,
  family: { slug: string; name: string; description?: string | null; ogImage?: string | null },
): Metadata {
  const descriptions: Record<Locale, string> = {
    sr: family.description ?? `Porodično stablo porodice ${family.name}. Istražite istoriju i poreklo.`,
    en: family.description ?? `Family tree of the ${family.name} family. Explore history and origins.`,
  };
  return buildMetadata({
    locale,
    title: family.name,
    description: descriptions[locale],
    paths: {
      sr: `/porodice/${family.slug}`,
      en: `/families/${family.slug}`,
    },
    image: family.ogImage ?? undefined,
  });
}

export function buildPersonMetadata(
  locale: Locale,
  person: { firstName: string; lastName?: string; familySlug: string; personId: string },
): Metadata {
  const fullName = `${person.firstName}${person.lastName ? ` ${person.lastName}` : ''}`;
  const descriptions: Record<Locale, string> = {
    sr: `Podaci o osobi ${fullName} u porodičnom stablu.`,
    en: `Profile of ${fullName} in the family tree.`,
  };
  return buildMetadata({
    locale,
    title: fullName,
    description: descriptions[locale],
    paths: {
      sr: `/porodice/${person.familySlug}/osoba/${person.personId}`,
      en: `/families/${person.familySlug}/person/${person.personId}`,
    },
  });
}

export function buildAboutMetadata(locale: Locale): Metadata {
  const titles: Record<Locale, string> = {
    sr: 'O projektu',
    en: 'About',
  };
  const descriptions: Record<Locale, string> = {
    sr: 'Saznajte više o Rodoslovu — platformi za istraživanje i čuvanje porodične istorije.',
    en: 'Learn more about Rodoslov — the platform for researching and preserving family history.',
  };
  return buildMetadata({
    locale,
    title: titles[locale],
    description: descriptions[locale],
    paths: { sr: '/o-projektu', en: '/about' },
  });
}

export function buildTreeMetadata(
  locale: Locale,
  family: { slug: string; name: string },
  noIndex = false,
): Metadata {
  const titles: Record<Locale, string> = {
    sr: `${family.name} — Stablo`,
    en: `${family.name} — Tree`,
  };
  const descriptions: Record<Locale, string> = {
    sr: `Interaktivno porodično stablo porodice ${family.name}.`,
    en: `Interactive family tree of the ${family.name} family.`,
  };
  return buildMetadata({
    locale,
    title: titles[locale],
    description: descriptions[locale],
    paths: {
      sr: `/porodice/${family.slug}/stablo`,
      en: `/families/${family.slug}/tree`,
    },
    noIndex,
  });
}

export function buildHowToUseMetadata(locale: Locale): Metadata {
  const titles: Record<Locale, string> = {
    sr: 'Kako koristiti sistem',
    en: 'How to use',
  };
  const descriptions: Record<Locale, string> = {
    sr: 'Naučite kako da koristite Rodoslov — kreirajte porodicu, dodajte članove, povežite srodnike i podelite porodično stablo.',
    en: 'Learn how to use Rodoslov — create a family, add members, connect relatives and share your family tree.',
  };
  return buildMetadata({
    locale,
    title: titles[locale],
    description: descriptions[locale],
    paths: { sr: '/kako-koristiti', en: '/how-to-use' },
  });
}

export function buildDonateMetadata(locale: Locale): Metadata {
  const titles: Record<Locale, string> = {
    sr: 'Podržite projekat',
    en: 'Support the project',
  };
  const descriptions: Record<Locale, string> = {
    sr: 'Vaša donacija pomaže da Rodoslov ostane besplatan i dostupan svima. Svaki evro se koristi za servere, razvoj i digitalizaciju.',
    en: 'Your donation helps keep Rodoslov free and accessible to everyone. Every euro is used for servers, development and digitisation.',
  };
  return buildMetadata({
    locale,
    title: titles[locale],
    description: descriptions[locale],
    paths: { sr: '/donacije', en: '/donate' },
  });
}
