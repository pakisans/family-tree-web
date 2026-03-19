'use client';

import { useState, useMemo } from 'react';
import { Link } from '@/i18n/navigation';
import { Gender } from '@/types/base.types';
import type { PersonSummaryDto } from '@/types/person.types';
import { SearchIcon } from '@/components/icons';

interface MembersClientViewProps {
  members: PersonSummaryDto[];
  slug: string;
  searchPlaceholder: string;
  noResultsLabel: string;
}

const GENDER_ACCENT: Record<Gender, string> = {
  [Gender.Male]: 'bg-blue-100 text-blue-700',
  [Gender.Female]: 'bg-rose-100 text-rose-700',
  [Gender.Unknown]: 'bg-muted/20 text-muted',
};

export function MembersClientView({
  members,
  slug,
  searchPlaceholder,
  noResultsLabel,
}: MembersClientViewProps) {
  const [search, setSearch] = useState('');

  const filtered = useMemo(() => {
    const term = search.trim().toLowerCase();
    if (!term) return members;
    return members.filter(
      (p) =>
        p.firstName.toLowerCase().includes(term) ||
        (p.lastName?.toLowerCase().includes(term) ?? false) ||
        (p.birthPlace?.toLowerCase().includes(term) ?? false),
    );
  }, [members, search]);

  return (
    <div>
      {/* Search */}
      <div className="relative mb-5">
        <SearchIcon className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-muted pointer-events-none" />
        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder={searchPlaceholder}
          className="w-full pl-11 pr-4 py-2.5 rounded-xl border border-border bg-card text-sm text-foreground placeholder:text-muted focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition"
        />
      </div>

      {filtered.length === 0 ? (
        <div className="bg-card rounded-2xl border border-border p-12 text-center">
          <p className="text-muted text-sm">{noResultsLabel}</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4 gap-3">
          {filtered.map((person) => {
            const birthYear = person.birthDate?.slice(0, 4);
            const deathYear = person.deathDate?.slice(0, 4);
            const years = birthYear
              ? deathYear
                ? `${birthYear} – ${deathYear}`
                : `* ${birthYear}`
              : null;
            const initials =
              person.firstName[0] + (person.lastName?.[0] ?? '');
            const accentClass = GENDER_ACCENT[person.gender] ?? GENDER_ACCENT[Gender.Unknown];

            return (
              <Link
                key={person.id}
                href={{
                  pathname: '/families/[slug]/person/[personId]',
                  params: { slug, personId: String(person.id) },
                }}
                className="group flex items-center gap-4 p-4 bg-card rounded-xl border border-border hover:border-primary/25 hover:shadow-md transition-all duration-200"
              >
                <div
                  className={`w-10 h-10 rounded-full flex items-center justify-center shrink-0 font-semibold text-sm ${accentClass}`}
                >
                  {initials}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="font-medium text-foreground group-hover:text-primary transition-colors truncate">
                    {person.firstName} {person.lastName}
                  </p>
                  <div className="flex items-center gap-2 mt-0.5 text-xs text-muted">
                    {years && <span>{years}</span>}
                    {person.birthPlace && (
                      <span className="truncate">{person.birthPlace}</span>
                    )}
                  </div>
                </div>
              </Link>
            );
          })}
        </div>
      )}
    </div>
  );
}
