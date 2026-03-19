'use client';

import { useCollaborators, useRemoveCollaborator } from '../hooks/useCollaborators';
import { useCurrentUser } from '@/hooks/useCurrentUser';
import { useFamily } from '@/features/families/hooks/useFamilies';
import { canManageFamilyAccess } from '@/lib/permissions';
import { Spinner } from '@/components/ui/Spinner';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';
import { ROLE_LABELS } from '@/lib/permissions';
import { FamilyAccessRole } from '@/types/family.types';
import type { Id } from '@/types/base.types';

const ROLE_BADGE_VARIANT: Record<FamilyAccessRole, 'primary' | 'gold' | 'muted'> = {
  [FamilyAccessRole.Owner]: 'primary',
  [FamilyAccessRole.Editor]: 'gold',
  [FamilyAccessRole.ReadOnly]: 'muted',
};

interface CollaboratorListProps {
  familyId: Id;
}

export function CollaboratorList({ familyId }: CollaboratorListProps) {
  const { user } = useCurrentUser();
  const { data: family } = useFamily(familyId);
  const { data: collaborators, isLoading } = useCollaborators(familyId);
  const removeCollaborator = useRemoveCollaborator(familyId);

  const canManage = canManageFamilyAccess(user, family?.userAccess ?? null);

  if (isLoading) return <div className="flex justify-center py-8"><Spinner /></div>;

  return (
    <div className="space-y-3">
      <h2 className="font-display text-xl font-bold text-foreground">
        Saradnici <span className="text-muted font-normal text-base ml-1">({collaborators?.totalCount ?? 0})</span>
      </h2>

      {!collaborators?.items.length ? (
        <div className="bg-card rounded-2xl border border-border p-10 text-center">
          <p className="text-sm text-muted">Nema saradnika.</p>
        </div>
      ) : (
        <div className="space-y-2">
          {collaborators.items.map((collab) => (
            <div key={collab.userId} className="flex items-center justify-between bg-card rounded-xl border border-border px-5 py-3.5">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center text-primary text-xs font-bold shrink-0">
                  {collab.firstName?.[0]}{collab.lastName?.[0]}
                </div>
                <div>
                  <p className="text-sm font-medium text-foreground">
                    {collab.firstName} {collab.lastName}
                  </p>
                  <p className="text-xs text-muted">{collab.email}</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <Badge variant={ROLE_BADGE_VARIANT[collab.role] ?? 'muted'}>
                  {ROLE_LABELS[collab.role] ?? collab.role}
                </Badge>
                {canManage && collab.role !== FamilyAccessRole.Owner && (
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => removeCollaborator.mutate(collab.userId)}
                    loading={removeCollaborator.isPending}
                    className="text-rose hover:text-rose"
                  >
                    Ukloni
                  </Button>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
