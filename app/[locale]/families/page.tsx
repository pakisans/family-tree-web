/**
 * Public families listing — Server Component shell.
 * Fetches all public families server-side (ISR), passes to client for search/filter.
 */

import { getTranslations } from 'next-intl/server';
import { buildFamiliesMetadata } from '@/lib/seo/metadata';
import { buildBreadcrumbJsonLd, jsonLdScript } from '@/lib/seo/structured-data';
import { serverFetch } from '@/lib/api/serverFetch';
import type { FamilySummaryDto } from '@/types/family.types';
import type { FilterList } from '@/types/api.types';
import type { Locale } from '@/i18n/routing';
import { FamiliesClientView } from './FamiliesClientView';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  return buildFamiliesMetadata(locale as Locale);
}

const BASE_URL = process.env.NEXT_PUBLIC_BASE_URL ?? 'https://rodoslov.rs';
const BACKEND_URL = process.env.BACKEND_URL ?? 'http://localhost:5000';

async function getPublicFamilies(): Promise<FamilySummaryDto[]> {
  try {
    const data = await serverFetch<FilterList<FamilySummaryDto>>(
      `${BACKEND_URL}/api/public/families`,
      { revalidate: 300 },
    );
    return data.items;
  } catch {
    return [];
  }
}

export default async function FamiliesPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'families' });
  const families = await getPublicFamilies();

  const breadcrumb = buildBreadcrumbJsonLd([
    { name: 'Rodoslov', url: `${BASE_URL}/${locale}` },
    { name: t('pageTitle'), url: `${BASE_URL}/${locale}/families` },
  ]);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: jsonLdScript(breadcrumb) }}
      />
      <main className="min-h-screen bg-background">
        <div className="bg-primary-dark text-white py-12 sm:py-16 2xl:py-20">
          <div className="max-w-7xl 2xl:max-w-screen-2xl mx-auto px-4 sm:px-6 lg:px-8 2xl:px-12">
            <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl 2xl:text-6xl font-bold mb-3">
              {t('pageTitle')}
            </h1>
            <p className="text-white/65 text-lg 2xl:text-xl max-w-2xl">
              {t('pageDescription')}
            </p>
          </div>
        </div>

        <FamiliesClientView
          families={families}
          labels={{
            search: t('search'),
            noFamilies: t('noFamilies'),
            noFamiliesDesc: t('noFamiliesDesc'),
            noResults: t('noResults'),
            noResultsDesc: t('noResultsDesc'),
            members: t('members'),
            public: t('public'),
            viewMembers: t('viewMembers'),
            viewTree: t('viewTree'),
            filterAll: t('filterAll'),
            filterWithTree: t('filterWithTree'),
          }}
        />
      </main>
    </>
  );
}
