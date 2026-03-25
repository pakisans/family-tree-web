'use client';

import Link from 'next/link';
import { useTranslations } from 'next-intl';
import { useFamilies } from '@/features/families/hooks/useFamilies';
import { FamilyCard } from '@/features/families/components/FamilyCard';
import { Spinner } from '@/components/ui/Spinner';
import { APP_ROUTES } from '@/constants/routes';
import { PlusIcon } from '@/components/icons';

export default function FamiliesPage() {
  const { data: families, isLoading } = useFamilies();
  const t = useTranslations('appFamilies');

  return (
    <div className="space-y-6 2xl:space-y-10 3xl:space-y-14">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-display text-3xl 2xl:text-5xl 3xl:text-7xl font-bold text-foreground leading-tight">{t('title')}</h1>
          <p className="text-muted text-sm 2xl:text-base 3xl:text-xl mt-1 2xl:mt-2 3xl:mt-4">{t('subtitle')}</p>
        </div>
        <Link
          href={APP_ROUTES.familyNew}
          className="inline-flex items-center gap-1.5 px-5 2xl:px-7 3xl:px-9 py-2.5 2xl:py-3 3xl:py-4 bg-primary text-white text-sm 2xl:text-base 3xl:text-lg font-semibold rounded-full hover:bg-primary-dark transition-colors shadow-sm"
        >
          <PlusIcon className="w-4 h-4 3xl:w-5 3xl:h-5" />
          {t('newFamily')}
        </Link>
      </div>

      {isLoading ? (
        <div className="flex justify-center py-16">
          <Spinner />
        </div>
      ) : !families?.items.length ? (
        <div className="bg-card rounded-2xl border border-border p-16 3xl:p-24 text-center">
          <h2 className="font-display text-xl 3xl:text-3xl font-bold text-foreground mb-2 3xl:mb-4">{t('noFamilies')}</h2>
          <p className="text-muted text-sm 3xl:text-lg mb-6 3xl:mb-10">{t('noFamiliesDesc')}</p>
          <Link
            href={APP_ROUTES.familyNew}
            className="inline-flex items-center gap-2 px-6 3xl:px-10 py-2.5 3xl:py-4 bg-primary text-white text-sm 3xl:text-lg font-semibold rounded-full hover:bg-primary-dark transition-colors"
          >
            {t('create')}
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 2xl:grid-cols-4 3xl:grid-cols-5 gap-5 2xl:gap-6 3xl:gap-8">
          {families.items.map((family) => (
            <FamilyCard key={family.id} family={family} linkTo="app" />
          ))}
        </div>
      )}
    </div>
  );
}
