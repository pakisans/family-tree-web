'use client';

import { useParams, useRouter } from 'next/navigation';
import { usePerson } from '@/features/persons/hooks/usePersons';
import { PersonForm } from '@/features/persons/components/PersonForm';
import { PageHeader } from '@/components/shared/PageHeader';
import { APP_ROUTES } from '@/constants/routes';
import { Spinner } from '@/components/ui/Spinner';
import { useCurrentUser } from '@/hooks/useCurrentUser';
import { useFamily } from '@/features/families/hooks/useFamilies';
import { canEditFamily } from '@/lib/permissions';

export default function EditMemberPage() {
  const { id, personId } = useParams<{ id: string; personId: string }>();
  const familyId = Number(id);
  const personIdNum = Number(personId);

  const { user } = useCurrentUser();
  const { data: family } = useFamily(familyId);
  const { data: person, isLoading } = usePerson(familyId, personIdNum);
  const router = useRouter();

  if (isLoading) return <div className="flex justify-center py-12"><Spinner /></div>;
  if (!person) return null;

  if (!canEditFamily(user, family?.userAccess ?? null)) {
    router.replace(APP_ROUTES.familyMember(id, personId));
    return null;
  }

  return (
    <div className="max-w-2xl">
      <PageHeader
        title={`Izmeni: ${person.firstName} ${person.lastName ?? ''}`}
        backHref={APP_ROUTES.familyMember(id, personId)}
      />
      <div className="bg-card rounded-2xl border border-border p-8">
        <PersonForm familyId={familyId} person={person} />
      </div>
    </div>
  );
}
