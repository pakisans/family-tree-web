'use client';

import { useState } from 'react';
import { useTranslations } from 'next-intl';
import { useUnions, useDeleteUnion } from '../hooks/useUnions';
import { usePersons } from '@/features/persons/hooks/usePersons';
import { useCurrentUser } from '@/hooks/useCurrentUser';
import { useMyFamilyRole } from '@/features/collaborators/hooks/useCollaborators';
import { canEditFamily } from '@/lib/permissions';
import { Spinner } from '@/components/ui/Spinner';
import { Button } from '@/components/ui/Button';
import { UnionForm } from './UnionForm';

interface UnionListProps {
  familyId: string;
}

export function UnionList({ familyId }: UnionListProps) {
  const [showForm, setShowForm] = useState(false);
  const { user } = useCurrentUser();
  const numFamilyId = Number(familyId);
  const myRole = useMyFamilyRole(numFamilyId);
  const { data: unions, isLoading } = useUnions(numFamilyId);
  const { data: persons } = usePersons(numFamilyId);
  const deleteUnion = useDeleteUnion(numFamilyId);
  const t = useTranslations('unions');
  const tCommon = useTranslations('common');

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
          {tCommon('unions')}{' '}
          <span className="text-muted font-normal text-base ml-1">
            ({unions?.totalCount ?? 0})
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
          <UnionForm
            familyId={familyId}
            persons={persons?.items ?? []}
            onSuccess={() => setShowForm(false)}
          />
        </div>
      )}

      {!unions?.items.length ? (
        <div className="bg-card rounded-2xl border border-border p-12 text-center">
          <p className="text-muted text-sm">{t('noItems')}</p>
        </div>
      ) : (
        <div className="space-y-2">
          {unions.items.map((union) => (
            <div
              key={union.id}
              className="flex items-center justify-between bg-card rounded-xl border border-border px-5 py-3.5"
            >
              <div className="text-sm">
                <span className="font-medium text-foreground">
                  {personMap.get(union.person1Id) ?? union.person1Id}
                </span>
                <span className="mx-2 text-gold font-bold">♦</span>
                <span className="font-medium text-foreground">
                  {personMap.get(union.person2Id) ?? union.person2Id}
                </span>
                {union.startDate && (
                  <span className="ml-3 text-xs text-muted">
                    {union.startDate.slice(0, 4)}
                  </span>
                )}
              </div>
              {canEdit && (
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => deleteUnion.mutate(union.id)}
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
