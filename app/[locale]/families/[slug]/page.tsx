/**
 * Public family detail page — Server Component.
 * Shows family info, searchable member list, and tree link.
 */

import { getTranslations } from 'next-intl/server';
import { notFound } from 'next/navigation';
import { Link } from '@/i18n/navigation';
import { buildFamilyMetadata } from '@/lib/seo/metadata';
import { ChartBarIcon } from '@/components/icons';
import {
  buildFamilyJsonLd,
  buildBreadcrumbJsonLd,
  jsonLdScript,
} from '@/lib/seo/structured-data';
import { serverFetch, ServerFetchError } from '@/lib/api/serverFetch';
import type { FamilyDto } from '@/types/family.types';
import type { PersonSummaryDto } from '@/types/person.types';
import type { FilterList } from '@/types/api.types';
import type { Locale } from '@/i18n/routing';
import { MembersClientView } from './MembersClientView';

const BASE_URL = process.env.NEXT_PUBLIC_BASE_URL ?? 'https://rodoslov.rs';
const BACKEND_URL = process.env.BACKEND_URL ?? 'http://localhost:5000';

async function getFamily(slug: string): Promise<FamilyDto | null> {
  try {
    return await serverFetch<FamilyDto>(
      `${BACKEND_URL}/api/public/families/${slug}`,
      { revalidate: 300 },
    );
  } catch (err) {
    if (err instanceof ServerFetchError && err.statusCode === 404) return null;
    throw err;
  }
}

async function getFamilyMembers(slug: string): Promise<PersonSummaryDto[]> {
  try {
    const data = await serverFetch<FilterList<PersonSummaryDto>>(
      `${BACKEND_URL}/api/public/families/${slug}/members?page=0&perPage=200`,
      { revalidate: 300 },
    );
    return data.items;
  } catch {
    return [];
  }
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale, slug } = await params;
  const family = await getFamily(slug);
  if (!family) return {};
  return buildFamilyMetadata(locale as Locale, {
    slug: family.slug,
    name: family.name,
    description: family.description,
    ogImage: null,
  });
}

export default async function FamilyPage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale, slug } = await params;
  const family = await getFamily(slug);

  if (!family) notFound();

  const t = await getTranslations({ locale, namespace: 'family' });
  const tCommon = await getTranslations({ locale, namespace: 'common' });

  const members = family.isPublic ? await getFamilyMembers(slug) : [];

  const breadcrumb = buildBreadcrumbJsonLd([
    { name: 'Rodoslov', url: `${BASE_URL}/${locale}` },
    { name: t('members'), url: `${BASE_URL}/${locale}/families` },
    { name: family.name, url: `${BASE_URL}/${locale}/families/${slug}` },
  ]);

  const familyJsonLd = buildFamilyJsonLd(
    {
      name: family.name,
      slug: family.slug,
      description: family.description,
      origin: family.originPlace,
      memberCount: members.length,
    },
    locale,
  );

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdScript(breadcrumb) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdScript(familyJsonLd) }} />

      <main className="min-h-screen bg-background">
        {/* Hero */}
        <div className="bg-primary-dark text-white py-12 sm:py-16">
          <div className="max-w-7xl 2xl:max-w-screen-2xl mx-auto px-4 sm:px-6 lg:px-8 2xl:px-12">
            <nav aria-label="breadcrumb" className="flex items-center gap-2 text-sm text-white/50 mb-6">
              <Link href="/" className="hover:text-white transition-colors">Rodoslov</Link>
              <span>/</span>
              <Link href="/families" className="hover:text-white transition-colors">{t('members')}</Link>
              <span>/</span>
              <span className="text-white/80">{family.name}</span>
            </nav>

            <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl 2xl:text-6xl font-bold mb-4">{family.name}</h1>

            <div className="flex flex-wrap items-center gap-5 text-sm text-white/65">
              {family.originPlace && (
                <span>{t('origin')}: <strong className="text-white/85">{family.originPlace}</strong></span>
              )}
              {family.foundedYear && (
                <span>{t('founded')}: <strong className="text-white/85">{family.foundedYear}</strong></span>
              )}
              <span>{t('members')}: <strong className="text-white/85">{members.length}</strong></span>
              {family.allowPublicTree && (
                <Link
                  href={{ pathname: '/families/[slug]/tree', params: { slug } }}
                  className="flex items-center gap-2 px-5 py-2 bg-white/15 hover:bg-white/25 border border-white/25 rounded-full font-semibold transition-all duration-200"
                >
                  <ChartBarIcon className="w-4 h-4" />
                  {t('tree')}
                </Link>
              )}
            </div>
          </div>
        </div>

        <div className="max-w-7xl 2xl:max-w-screen-2xl mx-auto px-4 sm:px-6 lg:px-8 2xl:px-12 py-10 2xl:py-14">
          <div className="grid grid-cols-1 lg:grid-cols-3 2xl:grid-cols-4 gap-8 2xl:gap-10">
            {/* Sidebar */}
            <aside className="lg:col-span-1 space-y-5">
              {family.description && (
                <div className="bg-card rounded-2xl border border-border p-6">
                  <h2 className="font-display text-lg font-bold text-foreground mb-3">{t('about')}</h2>
                  <p className="text-sm text-muted leading-relaxed">{family.description}</p>
                </div>
              )}

              <div className="bg-card rounded-2xl border border-border p-6 space-y-3 text-sm">
                {family.originPlace && (
                  <div className="flex justify-between">
                    <span className="text-muted">{t('origin')}</span>
                    <span className="font-medium text-foreground">{family.originPlace}</span>
                  </div>
                )}
                {family.foundedYear && (
                  <div className="flex justify-between">
                    <span className="text-muted">{t('founded')}</span>
                    <span className="font-medium text-foreground">{family.foundedYear}</span>
                  </div>
                )}
                <div className="flex justify-between">
                  <span className="text-muted">{t('members')}</span>
                  <span className="font-medium text-foreground">{members.length}</span>
                </div>
              </div>

              {family.allowPublicTree && (
                <Link
                  href={{ pathname: '/families/[slug]/tree', params: { slug } }}
                  className="flex items-center justify-center gap-2 w-full px-6 py-3 bg-primary text-white font-semibold rounded-full hover:bg-primary-dark transition-all duration-200 shadow-md"
                >
                  <ChartBarIcon className="w-4 h-4" />
                  {t('tree')}
                </Link>
              )}
            </aside>

            {/* Members */}
            <div className="lg:col-span-2 2xl:col-span-3">
              <h2 className="font-display text-2xl font-bold text-foreground mb-6">{t('members')}</h2>
              {!family.isPublic ? (
                <div className="bg-card rounded-2xl border border-border p-12 text-center">
                  <p className="text-muted">{t('privateNotice')}</p>
                </div>
              ) : (
                <MembersClientView
                  members={members}
                  slug={slug}
                  searchPlaceholder={tCommon('search')}
                  noResultsLabel={tCommon('noResults')}
                />
              )}
            </div>
          </div>
        </div>
      </main>
    </>
  );
}
