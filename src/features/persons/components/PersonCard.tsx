import Link from 'next/link';
import { Badge } from '@/components/ui/Badge';
import { Gender } from '@/types/base.types';
import type { PersonSummaryDto } from '@/types/person.types';

interface PersonCardProps {
  person: PersonSummaryDto;
  familyId: string;
}

function formatYear(date: string | null): string | null {
  if (!date) return null;
  return date.slice(0, 4);
}

const GENDER_LABELS: Record<Gender, string> = {
  [Gender.Unknown]: '?',
  [Gender.Male]: 'M',
  [Gender.Female]: 'Ž',
};

export function PersonCard({ person, familyId }: PersonCardProps) {
  const birthYear = formatYear(person.birthDate);
  const years = birthYear
    ? `${birthYear}${person.deathDate ? ` – ${formatYear(person.deathDate)}` : ''}`
    : null;

  return (
    <Link
      href={`/app/families/${familyId}/members/${person.id}`}
      className="group flex items-center gap-4 p-4 bg-card rounded-xl border border-border hover:border-primary/25 hover:shadow-md transition-all duration-200"
    >
      <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center shrink-0 text-primary font-semibold text-sm">
        {person.firstName[0]}
        {person.lastName?.[0]}
      </div>

      <div className="flex-1 min-w-0">
        <p className="font-medium text-foreground group-hover:text-primary transition-colors truncate">
          {person.firstName} {person.lastName}
        </p>
        <div className="flex items-center gap-2 mt-0.5">
          {years && <span className="text-xs text-muted">{years}</span>}
          {person.birthPlace && (
            <span className="text-xs text-muted truncate">
              {person.birthPlace}
            </span>
          )}
        </div>
      </div>

      <div className="flex items-center gap-2 shrink-0">
        <span className="text-xs font-medium text-muted">
          {GENDER_LABELS[person.gender]}
        </span>
        {!person.isPublic && <Badge variant="muted">Privatno</Badge>}
      </div>
    </Link>
  );
}
