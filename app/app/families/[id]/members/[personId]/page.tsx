'use client';

import Link from 'next/link';
import { useParams } from 'next/navigation';
import { useTranslations } from 'next-intl';
import { usePerson } from '@/features/persons/hooks/usePersons';
import { useCurrentUser } from '@/hooks/useCurrentUser';
import { useMyFamilyRole } from '@/features/collaborators/hooks/useCollaborators';
import { canEditFamily } from '@/lib/permissions';
import { APP_ROUTES } from '@/constants/routes';
import { Spinner } from '@/components/ui/Spinner';
import { Badge } from '@/components/ui/Badge';
import { Gender } from '@/types/base.types';

function formatDate(date: string | null | undefined): string | null {
  if (!date) return null;
  return date.slice(0, 10);
}

export default function PersonDetailPage() {
  const { id, personId } = useParams<{ id: string; personId: string }>();
  const familyId = Number(id);
  const personIdNum = Number(personId);

  const { user } = useCurrentUser();
  const myRole = useMyFamilyRole(familyId);
  const { data: person, isLoading } = usePerson(familyId, personIdNum);
  const t = useTranslations('person');
  const tMembers = useTranslations('members');
  const tCommon = useTranslations('common');

  const genderLabel: Record<Gender, string> = {
    [Gender.Unknown]: t('unknown'),
    [Gender.Male]: t('male'),
    [Gender.Female]: t('female'),
  };

  const canEdit = canEditFamily(user, myRole);

  if (isLoading)
    return (
      <div className="flex justify-center py-12">
        <Spinner />
      </div>
    );
  if (!person) return null;

  return (
    <div className="max-w-3xl space-y-6">
      <div className="flex items-start justify-between">
        <div className="flex items-center gap-4">
          <div className="w-14 h-14 rounded-full bg-primary/10 flex items-center justify-center text-primary font-bold text-lg shrink-0">
            {person.firstName[0]}
            {person.lastName?.[0] ?? ''}
          </div>
          <div>
            <h2 className="font-display text-2xl font-bold text-foreground">
              {person.firstName} {person.lastName}
            </h2>
            <div className="flex items-center gap-2 mt-1">
              <Badge variant="muted">{genderLabel[person.gender]}</Badge>
              {!person.isPublic && (
                <Badge variant="warning">{tMembers('private')}</Badge>
              )}
            </div>
          </div>
        </div>
        {canEdit && (
          <Link
            href={APP_ROUTES.familyMemberEdit(id, personId)}
            className="px-4 py-2 text-sm font-semibold border-2 border-primary text-primary rounded-full hover:bg-primary hover:text-white transition-all duration-200"
          >
            {tCommon('edit')}
          </Link>
        )}
      </div>

      <div className="bg-card rounded-2xl border border-border p-6">
        <h3 className="font-display font-bold text-foreground mb-4">
          {tMembers('personalData')}
        </h3>
        <dl className="grid grid-cols-2 gap-4">
          {person.birthDate && (
            <div>
              <dt className="text-xs font-semibold text-muted uppercase tracking-wider mb-1">
                {t('born')}
              </dt>
              <dd className="text-sm text-foreground">
                {formatDate(person.birthDate)}
              </dd>
            </div>
          )}
          {person.birthPlace && (
            <div>
              <dt className="text-xs font-semibold text-muted uppercase tracking-wider mb-1">
                {t('birthPlace')}
              </dt>
              <dd className="text-sm text-foreground">{person.birthPlace}</dd>
            </div>
          )}
          {person.deathDate && (
            <div>
              <dt className="text-xs font-semibold text-muted uppercase tracking-wider mb-1">
                {t('died')}
              </dt>
              <dd className="text-sm text-foreground">
                {formatDate(person.deathDate)}
              </dd>
            </div>
          )}
          {person.deathPlace && (
            <div>
              <dt className="text-xs font-semibold text-muted uppercase tracking-wider mb-1">
                {t('deathPlace')}
              </dt>
              <dd className="text-sm text-foreground">{person.deathPlace}</dd>
            </div>
          )}
        </dl>
      </div>

      {person.biography && (
        <div className="bg-card rounded-2xl border border-border p-6">
          <h3 className="font-display font-bold text-foreground mb-3">
            {t('biography')}
          </h3>
          <p className="text-sm text-muted leading-relaxed whitespace-pre-wrap">
            {person.biography}
          </p>
        </div>
      )}
    </div>
  );
}
