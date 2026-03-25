'use client';

import { useTranslations } from 'next-intl';
import { FamilyForm } from '@/features/families/components/FamilyForm';
import { PageHeader } from '@/components/shared/PageHeader';

export default function NewFamilyPage() {
  const t = useTranslations('appFamilies');

  return (
    <div className="max-w-xl">
      <PageHeader
        title={t('newTitle')}
        description={t('newDesc')}
        backHref="/app/families"
      />
      <div className="bg-card rounded-2xl border border-border p-8">
        <FamilyForm />
      </div>
    </div>
  );
}
