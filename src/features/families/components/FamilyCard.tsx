import Link from 'next/link';
import { Badge } from '@/components/ui/Badge';
import type { FamilySummaryDto } from '@/types/family.types';

interface FamilyCardProps {
  family: FamilySummaryDto;
  /** App route (/app/families/[id]) vs public route (/families/[slug]) */
  linkTo?: 'app' | 'public';
}

export function FamilyCard({ family, linkTo = 'app' }: FamilyCardProps) {
  console.log(family);
  const href =
    linkTo === 'app'
      ? `/app/families/${family.id}/members`
      : `/families/${family.slug}`;

  return (
    <Link
      href={href}
      className="group flex flex-col p-5 bg-card rounded-2xl border border-border hover:border-primary/25 hover:shadow-lg transition-all duration-200"
    >
      <div className="flex items-start justify-between gap-2 mb-3">
        <h3 className="font-display font-bold text-foreground group-hover:text-primary transition-colors">
          {family.name}
        </h3>
        <Badge variant={family.isPublic ? 'primary' : 'muted'}>
          {family.isPublic ? 'Javna' : 'Privatna'}
        </Badge>
      </div>

      {family.description && (
        <p className="text-sm text-muted line-clamp-2 mb-3">
          {family.description}
        </p>
      )}

      <div className="mt-auto flex items-center gap-3 text-xs text-muted">
        {family.originPlace && (
          <span className="flex items-center gap-1">
            <svg
              viewBox="0 0 20 20"
              fill="currentColor"
              className="w-3.5 h-3.5"
            >
              <path
                fillRule="evenodd"
                d="M9.69 18.933l.003.001C9.89 19.02 10 19 10 19s.11.02.308-.066l.002-.001.006-.003.018-.008a5.741 5.741 0 00.281-.14c.186-.096.446-.24.757-.433.62-.384 1.445-.966 2.274-1.765C15.302 14.988 17 12.493 17 9A7 7 0 103 9c0 3.492 1.698 5.988 3.355 7.584a13.731 13.731 0 002.273 1.765 11.842 11.842 0 00.976.544l.062.029.018.008.006.003zM10 11.25a2.25 2.25 0 100-4.5 2.25 2.25 0 000 4.5z"
                clipRule="evenodd"
              />
            </svg>
            {family.originPlace}
          </span>
        )}
        {family.memberCount !== undefined && (
          <span>{family.memberCount} članova</span>
        )}
      </div>
    </Link>
  );
}
