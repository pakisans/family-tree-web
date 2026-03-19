/**
 * JSON-LD structured data builders.
 * Used in public RSC pages via <script type="application/ld+json">.
 *
 * URL rules match routing.ts:
 * - Serbian (default, no prefix): /porodice, /porodice/[slug]/osoba/[id]
 * - English: /en/families, /en/families/[slug]/person/[id]
 */

const BASE_URL = process.env.NEXT_PUBLIC_BASE_URL ?? 'https://rodoslov.rs';

function buildUrl(path: string, locale: string): string {
  if (locale === 'sr') return `${BASE_URL}${path}`;
  return `${BASE_URL}/${locale}${path}`;
}

export function buildOrganizationJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: 'Rodoslov',
    url: BASE_URL,
    logo: `${BASE_URL}/logo.png`,
    sameAs: [],
    description:
      'Platforma za istraživanje, čuvanje i deljenje porodične istorije.',
  };
}

export function buildWebSiteJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: 'Rodoslov',
    url: BASE_URL,
    potentialAction: {
      '@type': 'SearchAction',
      target: {
        '@type': 'EntryPoint',
        urlTemplate: `${BASE_URL}/porodice?q={search_term_string}`,
      },
      'query-input': 'required name=search_term_string',
    },
  };
}

export function buildBreadcrumbJsonLd(
  items: Array<{ name: string; url: string }>,
) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: item.url,
    })),
  };
}

export function buildFamilyJsonLd(
  family: {
    name: string;
    slug: string;
    description?: string | null;
    origin?: string | null;
    memberCount?: number;
  },
  locale = 'sr',
) {
  const path = locale === 'sr' ? `/porodice/${family.slug}` : `/families/${family.slug}`;
  return {
    '@context': 'https://schema.org',
    '@type': 'FamilyRelationship',
    name: family.name,
    url: buildUrl(path, locale),
    description: family.description ?? undefined,
    ...(family.memberCount !== undefined && {
      numberOfItems: family.memberCount,
    }),
  };
}

export function buildPersonJsonLd(
  person: {
    firstName: string;
    lastName?: string;
    birthDate?: string | null;
    deathDate?: string | null;
    birthPlace?: string | null;
    biography?: string | null;
    familySlug: string;
    personId: string;
  },
  locale = 'sr',
) {
  const path =
    locale === 'sr'
      ? `/porodice/${person.familySlug}/osoba/${person.personId}`
      : `/families/${person.familySlug}/person/${person.personId}`;
  return {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: `${person.firstName}${person.lastName ? ` ${person.lastName}` : ''}`,
    url: buildUrl(path, locale),
    ...(person.birthDate && { birthDate: person.birthDate }),
    ...(person.deathDate && { deathDate: person.deathDate }),
    ...(person.birthPlace && { birthPlace: person.birthPlace }),
    ...(person.biography && { description: person.biography }),
  };
}

/** Renders JSON-LD as a <script> tag string — use dangerouslySetInnerHTML in RSC. */
export function jsonLdScript(data: object): string {
  return JSON.stringify(data);
}
