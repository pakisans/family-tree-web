/**
 * Centralized TanStack Query key factory.
 *
 * Follows the "query key factory" pattern: every entity has a root key,
 * and nested keys for list/detail/sub-resources.
 * This makes cache invalidation surgical and predictable.
 *
 * All IDs are number (Id = number) matching the backend contract.
 */

import type { Id } from '@/types/base.types';
import type { TreeControls } from '@/types/tree.types';

export const queryKeys = {
  // ── Auth ──────────────────────────────────────────────────────────────────
  auth: {
    session: () => ['auth', 'session'] as const,
  },

  // ── Families ──────────────────────────────────────────────────────────────
  families: {
    all: () => ['families'] as const,
    list: () => [...queryKeys.families.all(), 'list'] as const,
    detail: (id: Id) => [...queryKeys.families.all(), 'detail', id] as const,
    members: (id: Id) => [...queryKeys.families.all(), id, 'members'] as const,
    collaborators: (id: Id) => [...queryKeys.families.all(), id, 'collaborators'] as const,
    invitations: (id: Id) => [...queryKeys.families.all(), id, 'invitations'] as const,
  },

  // ── Persons ───────────────────────────────────────────────────────────────
  persons: {
    all: () => ['persons'] as const,
    list: (familyId: Id) => [...queryKeys.persons.all(), 'list', familyId] as const,
    detail: (familyId: Id, personId: Id) =>
      [...queryKeys.persons.all(), 'detail', familyId, personId] as const,
    parents: (familyId: Id, personId: Id) =>
      [...queryKeys.persons.all(), familyId, personId, 'parents'] as const,
    children: (familyId: Id, personId: Id) =>
      [...queryKeys.persons.all(), familyId, personId, 'children'] as const,
    tree: (personId: Id, controls: TreeControls) =>
      [...queryKeys.persons.all(), personId, 'graph', controls] as const,
  },

  // ── Relationships ─────────────────────────────────────────────────────────
  relationships: {
    all: () => ['relationships'] as const,
    list: (familyId: Id) => [...queryKeys.relationships.all(), 'list', familyId] as const,
    detail: (id: Id) => [...queryKeys.relationships.all(), 'detail', id] as const,
  },

  // ── Unions ────────────────────────────────────────────────────────────────
  unions: {
    all: () => ['unions'] as const,
    list: (familyId: Id) => [...queryKeys.unions.all(), 'list', familyId] as const,
    detail: (id: Id) => [...queryKeys.unions.all(), 'detail', id] as const,
    partners: (personId: Id) => [...queryKeys.unions.all(), 'partners', personId] as const,
  },

  // ── Admin ─────────────────────────────────────────────────────────────────
  admin: {
    users: () => ['admin', 'users'] as const,
    families: () => ['admin', 'families'] as const,
    invitations: () => ['admin', 'invitations'] as const,
  },
} as const;
