'use client';

import { useState, useMemo } from 'react';
import { Link } from '@/i18n/navigation';
import type { FamilySummaryDto } from '@/types/family.types';
import { MapPinIcon, PersonIcon, UsersIcon, SearchIcon } from '@/components/icons';

interface Labels {
  search: string;
  noFamilies: string;
  noFamiliesDesc: string;
  noResults: string;
  noResultsDesc: string;
  members: string;
  public: string;
  viewMembers: string;
  viewTree: string;
  filterAll: string;
  filterWithTree: string;
}

interface FamiliesClientViewProps {
  families: FamilySummaryDto[];
  labels: Labels;
}

type Filter = 'all' | 'withTree';

export function FamiliesClientView({ families, labels }: FamiliesClientViewProps) {
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState<Filter>('all');

  const filtered = useMemo(() => {
    const term = search.trim().toLowerCase();
    return families.filter((f) => {
      const matchesSearch =
        !term ||
        f.name.toLowerCase().includes(term) ||
        (f.originPlace?.toLowerCase().includes(term) ?? false) ||
        (f.description?.toLowerCase().includes(term) ?? false);
      const matchesFilter = filter === 'all' || (filter === 'withTree' && f.allowPublicTree);
      return matchesSearch && matchesFilter;
    });
  }, [families, search, filter]);

  if (families.length === 0) {
    return (
      <div className="max-w-7xl 2xl:max-w-screen-2xl mx-auto px-4 sm:px-6 lg:px-8 py-24 text-center">
        <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-5">
          <UsersIcon className="w-7 h-7 text-primary" />
        </div>
        <h2 className="font-display text-2xl font-bold text-foreground mb-2">{labels.noFamilies}</h2>
        <p className="text-muted">{labels.noFamiliesDesc}</p>
      </div>
    );
  }

  return (
    <div className="max-w-7xl 2xl:max-w-screen-2xl mx-auto px-4 sm:px-6 lg:px-8 2xl:px-12 py-10">
      {/* Search + filter bar */}
      <div className="flex flex-col sm:flex-row gap-3 mb-8">
        <div className="relative flex-1">
          <SearchIcon className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-muted pointer-events-none" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder={labels.search}
            className="w-full pl-11 pr-4 py-2.5 rounded-xl border border-border bg-card text-sm text-foreground placeholder:text-muted focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition"
          />
        </div>

        <div className="flex rounded-xl border border-border overflow-hidden bg-card shrink-0 text-sm font-medium">
          <button
            onClick={() => setFilter('all')}
            className={`cursor-pointer px-4 py-2.5 transition-colors ${filter === 'all' ? 'bg-primary text-white' : 'text-muted hover:text-foreground'}`}
          >
            {labels.filterAll}
            <span className="ml-1.5 text-xs opacity-70">({families.length})</span>
          </button>
          <button
            onClick={() => setFilter('withTree')}
            className={`cursor-pointer px-4 py-2.5 border-l border-border transition-colors ${filter === 'withTree' ? 'bg-primary text-white' : 'text-muted hover:text-foreground'}`}
          >
            {labels.filterWithTree}
            <span className="ml-1.5 text-xs opacity-70">
              ({families.filter((f) => f.allowPublicTree).length})
            </span>
          </button>
        </div>
      </div>

      {/* Results */}
      {filtered.length === 0 ? (
        <div className="text-center py-20">
          <div className="w-14 h-14 rounded-full bg-muted/10 flex items-center justify-center mx-auto mb-4">
            <SearchIcon className="w-6 h-6 text-muted" />
          </div>
          <h2 className="font-display text-xl font-bold text-foreground mb-1">{labels.noResults}</h2>
          <p className="text-muted text-sm">{labels.noResultsDesc}</p>
        </div>
      ) : (
        <>
          <p className="text-xs text-muted mb-5">
            {filtered.length} / {families.length}
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 2xl:grid-cols-4 gap-6">
            {filtered.map((family) => (
              <FamilyCard key={family.id} family={family} labels={labels} />
            ))}
          </div>
        </>
      )}
    </div>
  );
}

function FamilyCard({ family, labels }: { family: FamilySummaryDto; labels: Labels }) {
  return (
    <article className="bg-card rounded-2xl border border-border hover:border-primary/25 hover:shadow-xl transition-all duration-300 overflow-hidden group flex flex-col">
      <div className="h-1.5 bg-linear-to-r from-primary to-primary-light" />

      <div className="p-6 flex flex-col flex-1">
        {/* Name + badge */}
        <div className="flex items-start justify-between gap-3 mb-3">
          <h2 className="font-display text-xl font-bold text-foreground group-hover:text-primary transition-colors leading-tight">
            {family.name}
          </h2>
          <span className="shrink-0 text-xs font-semibold px-2.5 py-1 rounded-full bg-primary/10 text-primary">
            {labels.public}
          </span>
        </div>

        {/* Meta */}
        <div className="flex flex-wrap items-center gap-3 text-xs text-muted mb-4">
          {family.originPlace && (
            <span className="flex items-center gap-1">
              <MapPinIcon className="w-3.5 h-3.5 shrink-0" />
              {family.originPlace}
            </span>
          )}
          <span className="flex items-center gap-1">
            <PersonIcon className="w-3.5 h-3.5 shrink-0" />
            {family.memberCount ?? 0} {labels.members}
          </span>
        </div>

        {/* Description */}
        {family.description && (
          <p className="text-sm text-muted leading-relaxed line-clamp-2 flex-1 mb-5">
            {family.description}
          </p>
        )}

        {/* Actions */}
        <div className="flex items-center gap-2 pt-4 border-t border-border mt-auto">
          <Link
            href={{ pathname: '/families/[slug]', params: { slug: family.slug } }}
            className="flex-1 text-center px-4 py-2 text-sm font-semibold text-primary border-2 border-primary rounded-full hover:bg-primary hover:text-white transition-all duration-200"
          >
            {labels.viewMembers}
          </Link>
          {family.allowPublicTree && (
            <Link
              href={{ pathname: '/families/[slug]/tree', params: { slug: family.slug } }}
              className="flex-1 text-center px-4 py-2 text-sm font-semibold bg-primary text-white rounded-full hover:bg-primary-dark transition-all duration-200"
            >
              {labels.viewTree}
            </Link>
          )}
        </div>
      </div>
    </article>
  );
}
