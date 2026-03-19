'use client';

import { useParams, useRouter } from 'next/navigation';
import { PersonForm } from '@/features/persons/components/PersonForm';
import { PageHeader } from '@/components/shared/PageHeader';
import { APP_ROUTES } from '@/constants/routes';
import { useCurrentUser } from '@/hooks/useCurrentUser';
import { useFamily } from '@/features/families/hooks/useFamilies';
import { canEditFamily } from '@/lib/permissions';
import { Spinner } from '@/components/ui/Spinner';

export default function NewMemberPage() {
  const { id } = useParams<{ id: string }>();
  const numId = Number(id);
  const { user } = useCurrentUser();
  const { data: family, isLoading } = useFamily(numId);
  const router = useRouter();

  if (isLoading) return <div className="flex justify-center py-12"><Spinner /></div>;

  if (!canEditFamily(user, family?.userAccess ?? null)) {
    router.replace(APP_ROUTES.familyMembers(id));
    return null;
  }

  return (
    <div className="max-w-2xl">
      <PageHeader
        title="Novi član"
        description="Dodajte novog člana u porodično stablo"
        backHref={APP_ROUTES.familyMembers(id)}
      />
      <div className="bg-card rounded-2xl border border-border p-8">
        <PersonForm familyId={numId} />
      </div>
    </div>
  );
}
