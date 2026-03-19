'use client';

import { useParams } from 'next/navigation';
import { useFamily } from '@/features/families/hooks/useFamilies';
import { FamilySettingsForm } from '@/features/families/components/FamilySettingsForm';
import { DeleteFamilyButton } from '@/features/families/components/DeleteFamilyButton';
import { Spinner } from '@/components/ui/Spinner';
import { useCurrentUser } from '@/hooks/useCurrentUser';
import { canManageFamilySettings } from '@/lib/permissions';

export default function FamilySettingsPage() {
  const { id } = useParams<{ id: string }>();
  const { user } = useCurrentUser();
  const { data: family, isLoading } = useFamily(Number(id));

  if (isLoading) return <div className="flex justify-center py-12"><Spinner /></div>;
  if (!family) return null;

  if (!canManageFamilySettings(user, family.userAccess ?? null)) {
    return (
      <div className="bg-card rounded-2xl border border-border p-12 text-center">
        <p className="text-muted text-sm">Nemate dozvolu za upravljanje podešavanjima ove porodice.</p>
      </div>
    );
  }

  return (
    <div className="max-w-2xl space-y-8">
      <div className="bg-card rounded-2xl border border-border p-8">
        <h2 className="font-display text-lg font-bold text-foreground mb-6">Podešavanja porodice</h2>
        <FamilySettingsForm family={family} />
      </div>

      {/* Danger zone */}
      <div className="bg-card rounded-2xl border border-rose/30 p-8">
        <h2 className="font-display text-lg font-bold text-rose mb-2">Opasna zona</h2>
        <p className="text-sm text-muted mb-5">
          Brisanje porodice je trajno i ne može se poništiti. Svi članovi i veze biće obrisani.
        </p>
        <DeleteFamilyButton familyId={id} familyName={family.name} />
      </div>
    </div>
  );
}
