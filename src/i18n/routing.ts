import { defineRouting } from 'next-intl/routing';

export const locales = ['sr', 'en'] as const;
export type Locale = (typeof locales)[number];

export const defaultLocale: Locale = 'sr';

export const LOCALE_COOKIE = 'NEXT_LOCALE';

export const routing = defineRouting({
  locales,
  defaultLocale,
  localePrefix: 'as-needed',
  localeCookie: {
    name: LOCALE_COOKIE,
    maxAge: 60 * 60 * 24 * 365,
  },
  pathnames: {
    '/': '/',
    '/about': {
      sr: '/o-projektu',
      en: '/about',
    },
    '/donate': {
      sr: '/donacije',
      en: '/donate',
    },
    '/families': {
      sr: '/porodice',
      en: '/families',
    },
    '/families/[slug]': {
      sr: '/porodice/[slug]',
      en: '/families/[slug]',
    },
    '/families/[slug]/tree': {
      sr: '/porodice/[slug]/stablo',
      en: '/families/[slug]/tree',
    },
    '/families/[slug]/person/[personId]': {
      sr: '/porodice/[slug]/osoba/[personId]',
      en: '/families/[slug]/person/[personId]',
    },
    '/how-to-use': {
      sr: '/kako-koristiti',
      en: '/how-to-use',
    },
  },
});
