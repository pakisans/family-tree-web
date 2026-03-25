'use client';

import { useParams } from 'next/navigation';
import { useTranslations } from 'next-intl';
import { CollaboratorList } from '@/features/collaborators/components/CollaboratorList';
import { InviteForm } from '@/features/collaborators/components/InviteForm';
import { useCurrentUser } from '@/hooks/useCurrentUser';
import { useMyFamilyRole } from '@/features/collaborators/hooks/useCollaborators';
import { canInviteCollaborators } from '@/lib/permissions';

export default function CollaboratorsPage() {
  const { id } = useParams<{ id: string }>();
  const numId = Number(id);
  const { user } = useCurrentUser();
  const myRole = useMyFamilyRole(numId);
  const t = useTranslations('collabs');

  const canInvite = canInviteCollaborators(user, myRole);

  return (
    <div className="max-w-2xl space-y-8">
      {canInvite && (
        <div className="bg-card rounded-2xl border border-border p-6">
          <h2 className="font-display font-bold text-foreground mb-4">{t('inviteTitle')}</h2>
          <InviteForm familyId={numId} />
        </div>
      )}
      <CollaboratorList familyId={numId} />
    </div>
  );
}
