'use client';

import { useParams } from 'next/navigation';
import { CollaboratorList } from '@/features/collaborators/components/CollaboratorList';
import { InviteForm } from '@/features/collaborators/components/InviteForm';
import { useCurrentUser } from '@/hooks/useCurrentUser';
import { useFamily } from '@/features/families/hooks/useFamilies';
import { canInviteCollaborators } from '@/lib/permissions';

export default function CollaboratorsPage() {
  const { id } = useParams<{ id: string }>();
  const numId = Number(id);
  const { user } = useCurrentUser();
  const { data: family } = useFamily(numId);

  const canInvite = canInviteCollaborators(user, family?.userAccess ?? null);

  return (
    <div className="max-w-2xl space-y-8">
      {canInvite && (
        <div className="bg-card rounded-2xl border border-border p-6">
          <h2 className="font-display font-bold text-foreground mb-4">Pozovi saradnika</h2>
          <InviteForm familyId={numId} />
        </div>
      )}
      <CollaboratorList familyId={numId} />
    </div>
  );
}
