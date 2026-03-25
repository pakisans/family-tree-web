'use client';

import Link from 'next/link';
import { useParams } from 'next/navigation';
import { useTranslations } from 'next-intl';
import { usePersons } from '@/features/persons/hooks/usePersons';
import { PersonCard } from '@/features/persons/components/PersonCard';
import { useCurrentUser } from '@/hooks/useCurrentUser';
import { useMyFamilyRole } from '@/features/collaborators/hooks/useCollaborators';
import { canEditFamily } from '@/lib/permissions';
import { APP_ROUTES } from '@/constants/routes';
import { Spinner } from '@/components/ui/Spinner';
import { PlusIcon } from '@/components/icons';

export default function MembersPage() {
  const { id } = useParams<{ id: string }>();
  const numId = Number(id);
  const { user } = useCurrentUser();
  const myRole = useMyFamilyRole(numId);
  const { data: persons, isLoading } = usePersons(numId);
  const t = useTranslations('members');
  const tCommon = useTranslations('common');

  const canEdit = canEditFamily(user, myRole);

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
          {tCommon('members')}{' '}
          <span className="text-muted font-normal text-base ml-1">
            ({persons?.totalCount ?? 0})
          </span>
        </h2>
        {canEdit && (
          <Link
            href={APP_ROUTES.familyMemberNew(id)}
            className="inline-flex items-center gap-1.5 px-4 py-2 bg-primary text-white text-sm font-semibold rounded-full hover:bg-primary-dark transition-colors"
          >
            <PlusIcon className="w-4 h-4" />
            {t('addMember')}
          </Link>
        )}
      </div>

      {!persons?.items?.length ? (
        <div className="bg-card rounded-2xl border border-border p-12 text-center">
          <p className="text-muted text-sm">
            {t('noMembers')} {canEdit && t('addFirst')}
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {persons.items.map((person) => (
            <PersonCard key={person.id} person={person} familyId={id} />
          ))}
        </div>
      )}
    </div>
  );
}
