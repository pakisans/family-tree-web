'use client';

import { useParams, useRouter } from 'next/navigation';
import { useTranslations } from 'next-intl';
import { PersonForm } from '@/features/persons/components/PersonForm';
import { PageHeader } from '@/components/shared/PageHeader';
import { APP_ROUTES } from '@/constants/routes';
import { useCurrentUser } from '@/hooks/useCurrentUser';
import { useMyFamilyRole, useCollaborators } from '@/features/collaborators/hooks/useCollaborators';
import { canEditFamily } from '@/lib/permissions';
import { Spinner } from '@/components/ui/Spinner';

export default function NewMemberPage() {
  const { id } = useParams<{ id: string }>();
  const numId = Number(id);
  const { user } = useCurrentUser();
  const { isLoading } = useCollaborators(numId);
  const myRole = useMyFamilyRole(numId);
  const router = useRouter();
  const t = useTranslations('members');

  if (isLoading) return <div className="flex justify-center py-12"><Spinner /></div>;

  if (!canEditFamily(user, myRole)) {
    router.replace(APP_ROUTES.familyMembers(id));
    return null;
  }

  return (
    <div className="max-w-2xl">
      <PageHeader
        title={t('newTitle')}
        description={t('newDesc')}
        backHref={APP_ROUTES.familyMembers(id)}
      />
      <div className="bg-card rounded-2xl border border-border p-8">
        <PersonForm familyId={numId} />
      </div>
    </div>
  );
}
