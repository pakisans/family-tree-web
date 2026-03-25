import type { UserDto } from '@/types/auth.types';
import {
  FamilyAccessRole,
  FAMILY_ACCESS_ROLE_LABELS,
} from '@/types/base.types';
import type { FamilyDto } from '@/types/family.types';

export { FamilyAccessRole, FAMILY_ACCESS_ROLE_LABELS as ROLE_LABELS };

export const ROLE_COLORS: Record<FamilyAccessRole, string> = {
  [FamilyAccessRole.Owner]: 'bg-primary/10 text-primary',
  [FamilyAccessRole.Editor]: 'bg-gold/15 text-gold',
  [FamilyAccessRole.ReadOnly]: 'bg-muted/10 text-muted',
};

export function isSuperAdmin(user: UserDto | null): boolean {
  return user?.roles.includes('SuperAdmin') ?? false;
}

export function isAuthenticated(user: UserDto | null): boolean {
  return user !== null;
}

export function canReadFamily(
  user: UserDto | null,
  family: Pick<FamilyDto, 'isPublic'>,
  userRole: FamilyAccessRole | null,
): boolean {
  if (family.isPublic) return true;
  if (!user) return false;
  if (isSuperAdmin(user)) return true;
  return userRole !== null;
}

export function canEditFamily(
  user: UserDto | null,
  userRole: FamilyAccessRole | null,
): boolean {
  if (!user) return false;
  if (isSuperAdmin(user)) return true;
  return (
    userRole === FamilyAccessRole.Owner || userRole === FamilyAccessRole.Editor
  );
}

export function canManageFamilySettings(
  user: UserDto | null,
  userRole: FamilyAccessRole | null,
): boolean {
  if (!user) return false;
  if (isSuperAdmin(user)) return true;
  return userRole === FamilyAccessRole.Owner;
}

export function canManageFamilyAccess(
  user: UserDto | null,
  userRole: FamilyAccessRole | null,
): boolean {
  return canManageFamilySettings(user, userRole);
}

export function canInviteCollaborators(
  user: UserDto | null,
  userRole: FamilyAccessRole | null,
): boolean {
  return canManageFamilyAccess(user, userRole);
}

export function canDeleteFamily(
  user: UserDto | null,
  userRole: FamilyAccessRole | null,
): boolean {
  return canManageFamilySettings(user, userRole);
}

export function canViewPrivateFamily(
  user: UserDto | null,
  userRole: FamilyAccessRole | null,
): boolean {
  if (!user) return false;
  if (isSuperAdmin(user)) return true;
  return userRole !== null;
}

export function canViewPublicTree(
  family: Pick<FamilyDto, 'isPublic' | 'allowPublicTree'>,
): boolean {
  return family.isPublic && family.allowPublicTree;
}
