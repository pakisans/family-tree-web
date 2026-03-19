import type { MetadataRoute } from 'next';
import type { FamilySummaryDto } from '@/types/family.types';
import type { FilterList } from '@/types/api.types';

const BASE_URL = process.env.NEXT_PUBLIC_BASE_URL ?? 'https://rodoslov.rs';
const BACKEND_URL = process.env.BACKEND_URL ?? 'http://localhost:5000';

/** Localized paths per locale (matching routing.ts pathnames). sr has no URL prefix. */
const PATHS = {
  home: { sr: '/', en: '/en/' },
  families: { sr: '/porodice', en: '/en/families' },
  family: (slug: string) => ({ sr: `/porodice/${slug}`, en: `/en/families/${slug}` }),
  tree: (slug: string) => ({ sr: `/porodice/${slug}/stablo`, en: `/en/families/${slug}/tree` }),
};

async function getPublicFamilies(): Promise<FamilySummaryDto[]> {
  try {
    const res = await fetch(`${BACKEND_URL}/api/families/public`, {
      next: { revalidate: 3600 },
    });
    if (!res.ok) return [];
    const data = (await res.json()) as FilterList<FamilySummaryDto>;
    return data.items;
  } catch {
    return [];
  }
}

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const families = await getPublicFamilies();

  const staticRoutes: MetadataRoute.Sitemap = [
    {
      url: `${BASE_URL}${PATHS.home.sr}`,
      lastModified: new Date(),
      changeFrequency: 'weekly',
      priority: 1.0,
      alternates: {
        languages: {
          sr: `${BASE_URL}${PATHS.home.sr}`,
          en: `${BASE_URL}${PATHS.home.en}`,
          'x-default': `${BASE_URL}${PATHS.home.sr}`,
        },
      },
    },
    {
      url: `${BASE_URL}${PATHS.families.sr}`,
      lastModified: new Date(),
      changeFrequency: 'daily',
      priority: 0.9,
      alternates: {
        languages: {
          sr: `${BASE_URL}${PATHS.families.sr}`,
          en: `${BASE_URL}${PATHS.families.en}`,
          'x-default': `${BASE_URL}${PATHS.families.sr}`,
        },
      },
    },
    {
      url: `${BASE_URL}/donacije`,
      lastModified: new Date(),
      changeFrequency: 'monthly',
      priority: 0.6,
      alternates: {
        languages: {
          sr: `${BASE_URL}/donacije`,
          en: `${BASE_URL}/en/donate`,
          'x-default': `${BASE_URL}/donacije`,
        },
      },
    },
  ];

  const familyRoutes: MetadataRoute.Sitemap = families.map((family) => {
    const paths = PATHS.family(family.slug);
    return {
      url: `${BASE_URL}${paths.sr}`,
      lastModified: new Date(),
      changeFrequency: 'weekly' as const,
      priority: 0.8,
      alternates: {
        languages: {
          sr: `${BASE_URL}${paths.sr}`,
          en: `${BASE_URL}${paths.en}`,
          'x-default': `${BASE_URL}${paths.sr}`,
        },
      },
    };
  });

  const treeRoutes: MetadataRoute.Sitemap = families
    .filter((f) => f.allowPublicTree)
    .map((family) => {
      const paths = PATHS.tree(family.slug);
      return {
        url: `${BASE_URL}${paths.sr}`,
        lastModified: new Date(),
        changeFrequency: 'weekly' as const,
        priority: 0.7,
        alternates: {
          languages: {
            sr: `${BASE_URL}${paths.sr}`,
            en: `${BASE_URL}${paths.en}`,
            'x-default': `${BASE_URL}${paths.sr}`,
          },
        },
      };
    });

  return [...staticRoutes, ...familyRoutes, ...treeRoutes];
}
