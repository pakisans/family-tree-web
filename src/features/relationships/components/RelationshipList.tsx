'use client';

import { useState } from 'react';
import {
  useRelationships,
  useDeleteRelationship,
} from '../hooks/useRelationships';
import { usePersons } from '@/features/persons/hooks/usePersons';
import { useCurrentUser } from '@/hooks/useCurrentUser';
import { useFamily } from '@/features/families/hooks/useFamilies';
import { canEditFamily } from '@/lib/permissions';
import { Spinner } from '@/components/ui/Spinner';
import { Button } from '@/components/ui/Button';
import { RELATIONSHIP_TYPE_LABELS } from '@/types/base.types';
import { RelationshipForm } from './RelationshipForm';

interface RelationshipListProps {
  familyId: string;
}

export function RelationshipList({ familyId }: RelationshipListProps) {
  const [showForm, setShowForm] = useState(false);
  const { user } = useCurrentUser();
  const numFamilyId = Number(familyId);
  const { data: family } = useFamily(numFamilyId);
  const { data: relationships, isLoading } = useRelationships(numFamilyId);
  const { data: persons } = usePersons(numFamilyId);
  const deleteRelationship = useDeleteRelationship(numFamilyId);

  const canEdit = canEditFamily(user, family?.userAccess ?? null);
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
          Srodstvo{' '}
          <span className="text-muted font-normal text-base ml-1">
            ({relationships?.totalCount ?? 0})
          </span>
        </h2>
        {canEdit && (
          <Button size="sm" onClick={() => setShowForm(true)}>
            Dodaj vezu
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
          <p className="text-muted text-sm">Nema srodstvenih veza.</p>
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
                  {personMap.get(rel.fromPersonId) ?? rel.fromPersonName}
                </span>
                <span className="text-xs px-2 py-0.5 bg-primary/8 text-primary rounded-full font-medium">
                  {RELATIONSHIP_TYPE_LABELS[rel.type]}
                </span>
                <span className="font-medium text-foreground">
                  {personMap.get(rel.toPersonId) ?? rel.toPersonName}
                </span>
              </div>
              {canEdit && (
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => deleteRelationship.mutate(rel.id)}
                  className="text-rose hover:text-rose"
                >
                  Obriši
                </Button>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
