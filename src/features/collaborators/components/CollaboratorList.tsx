'use client';

import { useTranslations } from 'next-intl';
import { useCollaborators, useRemoveCollaborator, useMyFamilyRole } from '../hooks/useCollaborators';
import { useCurrentUser } from '@/hooks/useCurrentUser';
import { canManageFamilyAccess } from '@/lib/permissions';
import { Spinner } from '@/components/ui/Spinner';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';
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
  const myRole = useMyFamilyRole(familyId);
  const { data: collaborators, isLoading } = useCollaborators(familyId);
  const removeCollaborator = useRemoveCollaborator(familyId);
  const t = useTranslations('collabs');
  const tCommon = useTranslations('common');

  const roleLabels: Record<FamilyAccessRole, string> = {
    [FamilyAccessRole.Owner]: t('roleOwner'),
    [FamilyAccessRole.Editor]: t('roleEditor'),
    [FamilyAccessRole.ReadOnly]: t('roleReadonly'),
  };

  const canManage = canManageFamilyAccess(user, myRole);

  if (isLoading) return <div className="flex justify-center py-8"><Spinner /></div>;

  return (
    <div className="space-y-3">
      <h2 className="font-display text-xl font-bold text-foreground">
        {tCommon('collaborators')} <span className="text-muted font-normal text-base ml-1">({collaborators?.length ?? 0})</span>
      </h2>

      {!collaborators?.length ? (
        <div className="bg-card rounded-2xl border border-border p-10 text-center">
          <p className="text-sm text-muted">{t('noCollabs')}</p>
        </div>
      ) : (
        <div className="space-y-2">
          {collaborators.map((collab) => (
            <div key={collab.id} className="flex items-center justify-between bg-card rounded-xl border border-border px-5 py-3.5">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center text-primary text-xs font-bold shrink-0">
                  {collab.userFirstName?.[0]}{collab.userLastName?.[0]}
                </div>
                <div>
                  <p className="text-sm font-medium text-foreground">
                    {collab.userFirstName} {collab.userLastName}
                  </p>
                  <p className="text-xs text-muted">{collab.userEmail}</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <Badge variant={ROLE_BADGE_VARIANT[collab.accessRole] ?? 'muted'}>
                  {roleLabels[collab.accessRole] ?? collab.accessRole}
                </Badge>
                {canManage && collab.accessRole !== FamilyAccessRole.Owner && (
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => removeCollaborator.mutate(collab.id)}
                    loading={removeCollaborator.isPending}
                    className="text-rose hover:text-rose"
                  >
                    {t('remove')}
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
