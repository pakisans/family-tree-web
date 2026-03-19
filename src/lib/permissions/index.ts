/**
 * Frontend permission helpers.
 *
 * All permission checks are PURE FUNCTIONS. They accept the current user
 * and the relevant context (family access role) and return a boolean.
 *
 * These helpers drive:
 *   1. Route protection (in layouts)
 *   2. UI element visibility (hide/show buttons, actions, sections)
 *   3. Server-side pre-rendering decisions (only for public/private family)
 *
 * IMPORTANT: Frontend permissions are for UX only.
 * The backend enforces actual authorization. Never trust these alone.
 */

import type { UserDto } from '@/types/auth.types';
import { FamilyAccessRole, FAMILY_ACCESS_ROLE_LABELS } from '@/types/base.types';
import type { FamilyDto } from '@/types/family.types';

// Re-export for convenience
export { FamilyAccessRole, FAMILY_ACCESS_ROLE_LABELS as ROLE_LABELS };

export const ROLE_COLORS: Record<FamilyAccessRole, string> = {
  [FamilyAccessRole.Owner]: 'bg-primary/10 text-primary',
  [FamilyAccessRole.Editor]: 'bg-gold/15 text-gold',
  [FamilyAccessRole.ReadOnly]: 'bg-muted/10 text-muted',
};

// ─── Role Helpers ─────────────────────────────────────────────────────────────

export function isSuperAdmin(user: UserDto | null): boolean {
  return user?.roles.includes('SuperAdmin') ?? false;
}

export function isAuthenticated(user: UserDto | null): boolean {
  return user !== null;
}

// ─── Family-scoped Permissions ────────────────────────────────────────────────

/**
 * Can the user READ the family content?
 * - Public family → anyone
 * - Private family → must have any role (or be SuperAdmin)
 */
export function canReadFamily(
  user: UserDto | null,
  family: Pick<FamilyDto, 'isPublic'>,
  userRole: FamilyAccessRole | null
): boolean {
  if (family.isPublic) return true;
  if (!user) return false;
  if (isSuperAdmin(user)) return true;
  return userRole !== null;
}

/**
 * Can the user EDIT family content (persons, relationships, unions)?
 * Owner or Editor (+ SuperAdmin).
 */
export function canEditFamily(
  user: UserDto | null,
  userRole: FamilyAccessRole | null
): boolean {
  if (!user) return false;
  if (isSuperAdmin(user)) return true;
  return userRole === FamilyAccessRole.Owner || userRole === FamilyAccessRole.Editor;
}

/**
 * Can the user manage family settings (name, slug, visibility)?
 * Owner-only (+ SuperAdmin).
 */
export function canManageFamilySettings(
  user: UserDto | null,
  userRole: FamilyAccessRole | null
): boolean {
  if (!user) return false;
  if (isSuperAdmin(user)) return true;
  return userRole === FamilyAccessRole.Owner;
}

/**
 * Can the user manage collaborator access (add/remove)?
 * Owner-only (+ SuperAdmin).
 */
export function canManageFamilyAccess(
  user: UserDto | null,
  userRole: FamilyAccessRole | null
): boolean {
  return canManageFamilySettings(user, userRole);
}

/**
 * Can the user invite other users?
 */
export function canInviteCollaborators(
  user: UserDto | null,
  userRole: FamilyAccessRole | null
): boolean {
  return canManageFamilyAccess(user, userRole);
}

/**
 * Can the user delete the family?
 * Owner-only (+ SuperAdmin).
 */
export function canDeleteFamily(
  user: UserDto | null,
  userRole: FamilyAccessRole | null
): boolean {
  return canManageFamilySettings(user, userRole);
}

/**
 * Can the user view a private family?
 * Must have any role (Owner/Editor/ReadOnly) + be authenticated.
 */
export function canViewPrivateFamily(
  user: UserDto | null,
  userRole: FamilyAccessRole | null
): boolean {
  if (!user) return false;
  if (isSuperAdmin(user)) return true;
  return userRole !== null;
}

// ─── Public tree ─────────────────────────────────────────────────────────────

/**
 * Can the public (unauthenticated) user see the family tree?
 */
export function canViewPublicTree(
  family: Pick<FamilyDto, 'isPublic' | 'allowPublicTree'>
): boolean {
  return family.isPublic && family.allowPublicTree;
}
