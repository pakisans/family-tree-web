import { FamilyForm } from '@/features/families/components/FamilyForm';
import { PageHeader } from '@/components/shared/PageHeader';

export default function NewFamilyPage() {
  return (
    <div className="max-w-xl">
      <PageHeader
        title="Nova porodica"
        description="Kreirajte novo porodično stablo"
        backHref="/app/families"
      />
      <div className="bg-card rounded-2xl border border-border p-8">
        <FamilyForm />
      </div>
    </div>
  );
}
