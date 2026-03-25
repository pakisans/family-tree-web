'use client';

import Link from 'next/link';
import { useParams, usePathname } from 'next/navigation';
import { useTranslations } from 'next-intl';
import type { ReactNode } from 'react';
import { useFamily } from '@/features/families/hooks/useFamilies';
import { useCurrentUser } from '@/hooks/useCurrentUser';
import { useMyFamilyRole } from '@/features/collaborators/hooks/useCollaborators';
import {
  canEditFamily,
  canManageFamilyAccess,
  canManageFamilySettings,
} from '@/lib/permissions';
import { APP_ROUTES } from '@/constants/routes';
import { Spinner } from '@/components/ui/Spinner';

interface FamilyLayoutProps {
  children: ReactNode;
}

export default function FamilyLayout({ children }: FamilyLayoutProps) {
  const { id } = useParams<{ id: string }>();
  const pathname = usePathname();
  const { user } = useCurrentUser();
  const numId = Number(id);
  const { data: family, isLoading } = useFamily(numId);
  const myRole = useMyFamilyRole(numId);
  const t = useTranslations('common');
  const tFamily = useTranslations('family');

  if (isLoading) {
    return (
      <div className="flex justify-center py-20">
        <Spinner />
      </div>
    );
  }

  if (!family) return null;

  const navItems = [
    { href: APP_ROUTES.familyMembers(id), label: t('members') },
    { href: APP_ROUTES.familyTree(id), label: tFamily('tree') },
    ...(canEditFamily(user, myRole)
      ? [
          {
            href: APP_ROUTES.familyRelationships(id),
            label: t('relationships'),
          },
        ]
      : []),
    ...(canEditFamily(user, myRole)
      ? [{ href: APP_ROUTES.familyUnions(id), label: t('unions') }]
      : []),
    ...(canManageFamilyAccess(user, myRole)
      ? [
          {
            href: APP_ROUTES.familyCollaborators(id),
            label: t('collaborators'),
          },
        ]
      : []),
    ...(canManageFamilySettings(user, myRole)
      ? [{ href: APP_ROUTES.familySettings(id), label: t('settings') }]
      : []),
  ];

  return (
    <div className="space-y-4 sm:space-y-6 3xl:space-y-10">
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <p className="text-xs 3xl:text-sm text-muted font-medium mb-1 uppercase tracking-wider">
            {tFamily('familyLabel')}
          </p>
          <h1 className="font-display text-xl sm:text-2xl 2xl:text-3xl 3xl:text-5xl font-bold text-foreground truncate">
            {family.name}
          </h1>
          {family.originPlace && (
            <p className="text-sm 3xl:text-lg text-muted mt-0.5 truncate">
              {family.originPlace}
            </p>
          )}
        </div>
      </div>

      <nav className="flex items-center gap-0.5 border-b border-border overflow-x-auto scrollbar-hide -mx-4 sm:mx-0 px-4 sm:px-0">
        {navItems.map((item) => {
          const isActive = pathname === item.href;
          return (
            <Link
              key={item.href}
              href={item.href}
              className={`px-3 sm:px-4 3xl:px-6 py-2.5 3xl:py-4 text-sm 3xl:text-base font-medium border-b-2 transition-colors whitespace-nowrap shrink-0 ${
                isActive
                  ? 'border-primary text-primary'
                  : 'border-transparent text-muted hover:text-foreground hover:border-border'
              }`}
            >
              {item.label}
            </Link>
          );
        })}
      </nav>

      <div className="pt-1">{children}</div>
    </div>
  );
}
