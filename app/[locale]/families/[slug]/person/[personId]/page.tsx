/**
 * Public person detail page — Server Component.
 * Shows person info within the context of their public family.
 */

import { getTranslations } from 'next-intl/server';
import { notFound } from 'next/navigation';
import { Link } from '@/i18n/navigation';
import { buildPersonMetadata } from '@/lib/seo/metadata';
import {
  buildPersonJsonLd,
  buildBreadcrumbJsonLd,
  jsonLdScript,
} from '@/lib/seo/structured-data';
import { serverFetch, ServerFetchError } from '@/lib/api/serverFetch';
import { Gender } from '@/types/base.types';
import type { FamilyDto } from '@/types/family.types';
import type { PublicPersonTreeGraphDto, PublicGraphNode } from '@/types/tree.types';
import type { Locale } from '@/i18n/routing';

const BASE_URL = process.env.NEXT_PUBLIC_BASE_URL ?? 'https://rodoslov.rs';
const BACKEND_URL = process.env.BACKEND_URL ?? 'http://localhost:5000';

/** Minimal public person shape derived from the graph API. */
interface PublicPersonInfo {
  id: number;
  firstName: string;
  lastName: string | null;
  gender: Gender;
  birthDate: string | null;
  deathDate: string | null;
  birthPlace: string | null;
  deathPlace: string | null;
  biography: string | null;
  isPublic: true;
}

function parseGender(g: string | undefined): Gender {
  if (g === 'Male') return Gender.Male;
  if (g === 'Female') return Gender.Female;
  return Gender.Unknown;
}

function nodeToPersonInfo(node: PublicGraphNode): PublicPersonInfo | null {
  if (node.type !== 'person' || !node.personId) return null;
  return {
    id: node.personId,
    firstName: node.firstName ?? '',
    lastName: node.lastName ?? null,
    gender: parseGender(node.gender),
    birthDate: node.birthDate ?? null,
    deathDate: node.deathDate ?? null,
    birthPlace: null,  // not exposed in public graph response
    deathPlace: null,
    biography: null,
    isPublic: true,
  };
}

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

/**
 * Fetches a public person via GET /api/public/families/{slug}/graph/{personId}
 * with minimal depth (up=0, down=0) to retrieve just the root person node.
 */
async function getPerson(slug: string, personId: string): Promise<PublicPersonInfo | null> {
  try {
    const graph = await serverFetch<PublicPersonTreeGraphDto>(
      `${BACKEND_URL}/api/public/families/${slug}/graph/${personId}?up=0&down=0&includePartners=false&includeSiblings=false`,
      { revalidate: 300 },
    );
    const rootNode = graph.nodes.find(
      (n) => n.type === 'person' && n.personId === Number(personId),
    );
    return rootNode ? nodeToPersonInfo(rootNode) : null;
  } catch (err) {
    if (err instanceof ServerFetchError && err.statusCode === 404) return null;
    throw err;
  }
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; slug: string; personId: string }>;
}) {
  const { locale, slug, personId } = await params;
  const family = await getFamily(slug);
  if (!family) return {};
  const person = await getPerson(slug, personId);
  if (!person) return {};
  return buildPersonMetadata(locale as Locale, {
    firstName: person.firstName,
    lastName: person.lastName ?? undefined,
    familySlug: slug,
    personId,
  });
}

function formatDate(date: string | null | undefined): string | null {
  if (!date) return null;
  return date.slice(0, 10);
}

export default async function PersonPage({
  params,
}: {
  params: Promise<{ locale: string; slug: string; personId: string }>;
}) {
  const { locale, slug, personId } = await params;
  const family = await getFamily(slug);
  if (!family) notFound();

  const person = await getPerson(slug, personId);
  if (!person || !person.isPublic) notFound();

  const t = await getTranslations({ locale, namespace: 'person' });
  const tFamily = await getTranslations({ locale, namespace: 'family' });

  const breadcrumb = buildBreadcrumbJsonLd([
    { name: 'Rodoslov', url: `${BASE_URL}/${locale}` },
    { name: tFamily('members'), url: `${BASE_URL}/${locale}/families` },
    { name: family.name, url: `${BASE_URL}/${locale}/families/${slug}` },
    {
      name: `${person.firstName} ${person.lastName ?? ''}`,
      url: `${BASE_URL}/${locale}/families/${slug}/person/${personId}`,
    },
  ]);

  const personJsonLd = buildPersonJsonLd(
    {
      firstName: person.firstName,
      lastName: person.lastName ?? undefined,
      birthDate: person.birthDate,
      deathDate: person.deathDate,
      birthPlace: person.birthPlace,
      biography: person.biography,
      familySlug: slug,
      personId,
    },
    locale,
  );

  const genderLabel =
    person.gender === Gender.Male
      ? t('male')
      : person.gender === Gender.Female
        ? t('female')
        : t('unknown');

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: jsonLdScript(breadcrumb) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: jsonLdScript(personJsonLd) }}
      />

      <main className="min-h-screen bg-background">
        {/* Header */}
        <div className="bg-primary-dark text-white py-14">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <nav
              aria-label="breadcrumb"
              className="flex items-center gap-2 text-sm text-white/50 mb-6"
            >
              <Link href="/" className="hover:text-white transition-colors">
                Rodoslov
              </Link>
              <span>/</span>
              <Link
                href="/families"
                className="hover:text-white transition-colors"
              >
                {tFamily('members')}
              </Link>
              <span>/</span>
              <Link
                href={{ pathname: '/families/[slug]', params: { slug } }}
                className="hover:text-white transition-colors"
              >
                {family.name}
              </Link>
              <span>/</span>
              <span className="text-white/80">
                {person.firstName} {person.lastName}
              </span>
            </nav>

            <div className="flex items-center gap-5">
              <div className="w-16 h-16 rounded-full bg-white/15 flex items-center justify-center text-white font-bold text-xl shrink-0">
                {person.firstName[0]}
                {person.lastName?.[0] ?? ''}
              </div>
              <div>
                <h1 className="font-display text-3xl lg:text-4xl font-bold">
                  {person.firstName} {person.lastName}
                </h1>
                <p className="text-white/60 text-sm mt-1">{genderLabel}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Body */}
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Vitals */}
            <div className="md:col-span-1 space-y-4">
              <div className="bg-card rounded-2xl border border-border p-5 space-y-4">
                {person.birthDate && (
                  <div>
                    <dt className="text-xs font-semibold text-muted uppercase tracking-wider mb-1">
                      {t('born')}
                    </dt>
                    <dd className="text-sm font-medium text-foreground">
                      {formatDate(person.birthDate)}
                    </dd>
                  </div>
                )}
                {person.birthPlace && (
                  <div>
                    <dt className="text-xs font-semibold text-muted uppercase tracking-wider mb-1">
                      {t('birthPlace')}
                    </dt>
                    <dd className="text-sm font-medium text-foreground">
                      {person.birthPlace}
                    </dd>
                  </div>
                )}
                {person.deathDate && (
                  <div>
                    <dt className="text-xs font-semibold text-muted uppercase tracking-wider mb-1">
                      {t('died')}
                    </dt>
                    <dd className="text-sm font-medium text-foreground">
                      {formatDate(person.deathDate)}
                    </dd>
                  </div>
                )}
                {person.deathPlace && (
                  <div>
                    <dt className="text-xs font-semibold text-muted uppercase tracking-wider mb-1">
                      {t('deathPlace')}
                    </dt>
                    <dd className="text-sm font-medium text-foreground">
                      {person.deathPlace}
                    </dd>
                  </div>
                )}
              </div>
            </div>

            {/* Biography */}
            <div className="md:col-span-2 space-y-6">
              {person.biography && (
                <div className="bg-card rounded-2xl border border-border p-6">
                  <h2 className="font-display text-lg font-bold text-foreground mb-3">
                    {t('biography')}
                  </h2>
                  <p className="text-sm text-muted leading-relaxed whitespace-pre-wrap">
                    {person.biography}
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      </main>
    </>
  );
}
