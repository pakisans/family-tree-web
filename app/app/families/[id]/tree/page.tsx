'use client';

import { useParams, useRouter } from 'next/navigation';
import { FamilyTreeView } from '@/features/tree/components/FamilyTreeView';
import { APP_ROUTES } from '@/constants/routes';

export default function FamilyTreePage() {
  const { id } = useParams<{ id: string }>();
  const router = useRouter();

  function handlePersonClick(personId: string) {
    router.push(APP_ROUTES.familyMember(id, personId));
  }

  return (
    <div className="h-[calc(100dvh-12rem)] md:h-[calc(100dvh-14rem)] -mx-4 sm:-mx-6 -mb-5 sm:-mb-8 rounded-xl overflow-hidden border border-border">
      <FamilyTreeView
        familyId={id}
        onPersonClick={handlePersonClick}
      />
    </div>
  );
}
