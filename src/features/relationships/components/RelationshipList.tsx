'use client';

import { useState } from 'react';
import { useTranslations } from 'next-intl';
import {
  useRelationships,
  useDeleteRelationship,
} from '../hooks/useRelationships';
import { usePersons } from '@/features/persons/hooks/usePersons';
import { useCurrentUser } from '@/hooks/useCurrentUser';
import { useMyFamilyRole } from '@/features/collaborators/hooks/useCollaborators';
import { canEditFamily } from '@/lib/permissions';
import { Spinner } from '@/components/ui/Spinner';
import { Button } from '@/components/ui/Button';
import { RelationshipType } from '@/types/base.types';
import { RelationshipForm } from './RelationshipForm';

interface RelationshipListProps {
  familyId: string;
}

export function RelationshipList({ familyId }: RelationshipListProps) {
  const [showForm, setShowForm] = useState(false);
  const { user } = useCurrentUser();
  const numFamilyId = Number(familyId);
  const myRole = useMyFamilyRole(numFamilyId);
  const { data: relationships, isLoading } = useRelationships(numFamilyId);
  const { data: persons } = usePersons(numFamilyId);
  const deleteRelationship = useDeleteRelationship(numFamilyId);
  const t = useTranslations('rels');
  const tCommon = useTranslations('common');

  const typeLabels: Record<RelationshipType, string> = {
    [RelationshipType.Unknown]: '',
    [RelationshipType.Parent]: t('typeParent'),
    [RelationshipType.Child]: t('typeChild'),
    [RelationshipType.Sibling]: t('typeSibling'),
    [RelationshipType.AdoptiveParent]: t('typeAdoptive'),
    [RelationshipType.Guardian]: t('typeGuardian'),
  };

  const canEdit = canEditFamily(user, myRole);
  const personMap = new Map(
    persons?.items?.map((p) => [p.id, `${p.firstName} ${p.lastName ?? ''}`]) ??
      [],
  );

  if (isLoading)
    return (
      <div className="flex justify-center py-12">
        <Spinner />
      </div>
    );

  return (
    <div className="space-y-5">
      <div className="flex items-center justify-between">
        <h2 className="font-display text-xl font-bold text-foreground">
          {tCommon('relationships')}{' '}
          <span className="text-muted font-normal text-base ml-1">
            ({relationships?.totalCount ?? 0})
          </span>
        </h2>
        {canEdit && (
          <Button size="sm" onClick={() => setShowForm(true)}>
            {t('addButton')}
          </Button>
        )}
      </div>

      {showForm && canEdit && (
        <div className="bg-card rounded-2xl border border-border p-6">
          <RelationshipForm
            familyId={familyId}
            persons={persons?.items ?? []}
            onSuccess={() => setShowForm(false)}
          />
        </div>
      )}

      {!relationships?.items.length ? (
        <div className="bg-card rounded-2xl border border-border p-12 text-center">
          <p className="text-muted text-sm">{t('noItems')}</p>
        </div>
      ) : (
        <div className="space-y-2">
          {relationships.items.map((rel) => (
            <div
              key={rel.id}
              className="flex items-center justify-between bg-card rounded-xl border border-border px-5 py-3.5"
            >
              <div className="flex items-center gap-3 text-sm">
                <span className="font-medium text-foreground">
                  {personMap.get(rel.fromPersonId) ?? `#${rel.fromPersonId}`}
                </span>
                <span className="text-xs px-2 py-0.5 bg-primary/8 text-primary rounded-full font-medium">
                  {typeLabels[rel.relationshipType]}
                </span>
                <span className="font-medium text-foreground">
                  {personMap.get(rel.toPersonId) ?? `#${rel.toPersonId}`}
                </span>
              </div>
              {canEdit && (
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => deleteRelationship.mutate(rel.id)}
                  className="text-rose hover:text-rose"
                >
                  {tCommon('delete')}
                </Button>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
