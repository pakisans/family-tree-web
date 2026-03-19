/**
 * Public family tree page — RSC shell.
 * Validates access server-side, then hands off to the client-side graph renderer.
 */

import { getTranslations } from 'next-intl/server';
import { notFound } from 'next/navigation';
import { Link } from '@/i18n/navigation';
import { serverFetch, ServerFetchError } from '@/lib/api/serverFetch';
import type { FamilyDto } from '@/types/family.types';
import type { Locale } from '@/i18n/routing';
import { buildTreeMetadata } from '@/lib/seo/metadata';
import { LockIcon } from '@/components/icons';

const BACKEND_URL = process.env.BACKEND_URL ?? 'http://localhost:5000';

async function getFamily(slug: string): Promise<FamilyDto | null> {
  try {
    return await serverFetch<FamilyDto>(`${BACKEND_URL}/api/public/families/${slug}`, {
      revalidate: 300,
    });
  } catch (err) {
    if (err instanceof ServerFetchError && err.statusCode === 404) return null;
    throw err;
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
  return buildTreeMetadata(locale as Locale, { slug, name: family.name }, !family.allowPublicTree);
}

export default async function FamilyTreePage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale, slug } = await params;
  const family = await getFamily(slug);

  if (!family) notFound();

  const t = await getTranslations({ locale, namespace: 'tree' });
  const tFamily = await getTranslations({ locale, namespace: 'family' });

  if (!family.allowPublicTree) {
    return (
      <main className="min-h-screen bg-background flex items-center justify-center p-8">
        <div className="text-center max-w-md">
          <div className="w-14 h-14 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-5">
            <LockIcon className="w-6 h-6 text-primary" />
          </div>
          <h1 className="font-display text-2xl font-bold text-foreground mb-3">{tFamily('treeNotAvailable')}</h1>
          <Link href={{ pathname: '/families/[slug]', params: { slug } }} className="text-sm text-primary hover:underline">
            ← {tFamily('about')} {family.name}
          </Link>
        </div>
      </main>
    );
  }

  // The interactive graph renderer is a client component — lazy loaded.
  // It will fetch /api/families/:id/tree on the client with TanStack Query.
  const { FamilyTreeView } = await import('@/features/tree/components/FamilyTreeView');

  return (
    <main className="h-[calc(100dvh-4rem)] bg-background flex flex-col">
      {/* Toolbar */}
      <div className="flex items-center justify-between px-4 py-3 border-b border-border bg-card shrink-0">
        <div className="flex items-center gap-2 sm:gap-3 min-w-0">
          <Link
            href={{ pathname: '/families/[slug]', params: { slug } }}
            className="text-sm text-muted hover:text-foreground transition-colors whitespace-nowrap shrink-0"
          >
            ← <span className="hidden sm:inline">{family.name}</span><span className="sm:hidden">Nazad</span>
          </Link>
          <span className="text-border shrink-0">|</span>
          <h1 className="font-display font-bold text-foreground text-sm truncate">{t('title')}</h1>
        </div>
        <span className="text-xs text-muted hidden sm:block shrink-0 ml-3">{family.name}</span>
      </div>

      {/* Graph canvas — fills remaining height */}
      <div className="flex-1 min-h-0 overflow-hidden">
        <FamilyTreeView familySlug={slug} isPublic />
      </div>
    </main>
  );
}
