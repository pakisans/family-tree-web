'use client';

import { useParams } from 'next/navigation';
import { useTranslations } from 'next-intl';
import { useFamily } from '@/features/families/hooks/useFamilies';
import { FamilySettingsForm } from '@/features/families/components/FamilySettingsForm';
import { DeleteFamilyButton } from '@/features/families/components/DeleteFamilyButton';
import { Spinner } from '@/components/ui/Spinner';
import { useCurrentUser } from '@/hooks/useCurrentUser';
import { useMyFamilyRole } from '@/features/collaborators/hooks/useCollaborators';
import { canManageFamilySettings } from '@/lib/permissions';

export default function FamilySettingsPage() {
  const { id } = useParams<{ id: string }>();
  const { user } = useCurrentUser();
  const numId = Number(id);
  const { data: family, isLoading } = useFamily(numId);
  const myRole = useMyFamilyRole(numId);
  const t = useTranslations('familySettings');

  if (isLoading)
    return (
      <div className="flex justify-center py-12">
        <Spinner />
      </div>
    );
  if (!family) return null;

  if (!canManageFamilySettings(user, myRole)) {
    return (
      <div className="bg-card rounded-2xl border border-border p-12 text-center">
        <p className="text-muted text-sm">{t('noPermission')}</p>
      </div>
    );
  }

  return (
    <div className="max-w-2xl space-y-8">
      <div className="bg-card rounded-2xl border border-border p-8">
        <h2 className="font-display text-lg font-bold text-foreground mb-6">
          {t('title')}
        </h2>
        <FamilySettingsForm family={family} />
      </div>

      <div className="bg-card rounded-2xl border border-rose/30 p-8">
        <h2 className="font-display text-lg font-bold text-rose mb-2">
          {t('dangerTitle')}
        </h2>
        <p className="text-sm text-muted mb-5">{t('dangerDesc')}</p>
        <DeleteFamilyButton familyId={id} familyName={family.name} />
      </div>
    </div>
  );
}
