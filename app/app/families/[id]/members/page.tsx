'use client';

import Link from 'next/link';
import { useParams } from 'next/navigation';
import { usePersons } from '@/features/persons/hooks/usePersons';
import { PersonCard } from '@/features/persons/components/PersonCard';
import { useCurrentUser } from '@/hooks/useCurrentUser';
import { useFamily } from '@/features/families/hooks/useFamilies';
import { canEditFamily } from '@/lib/permissions';
import { APP_ROUTES } from '@/constants/routes';
import { Spinner } from '@/components/ui/Spinner';
import { PlusIcon } from '@/components/icons';

export default function MembersPage() {
  const { id } = useParams<{ id: string }>();
  const numId = Number(id);
  const { user } = useCurrentUser();
  const { data: family } = useFamily(numId);
  const { data: persons, isLoading } = usePersons(numId);

  const canEdit = canEditFamily(user, family?.userAccess ?? null);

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
          Članovi{' '}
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
            Dodaj člana
          </Link>
        )}
      </div>

      {!persons?.items?.length ? (
        <div className="bg-card rounded-2xl border border-border p-12 text-center">
          <p className="text-muted text-sm">
            Nema članova. {canEdit && 'Dodajte prvog člana.'}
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
