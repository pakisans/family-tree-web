import type { Id, BaseDto, BaseFilterRequest } from './base.types';
import { FamilyAccessRole, InvitationStatus } from './base.types';

// Re-export so consumers can import roles/status from family.types
export { FamilyAccessRole, InvitationStatus };

// ─── Family ───────────────────────────────────────────────────────────────────

export interface FamilyDto extends BaseDto {
  name: string;
  slug: string;
  description: string | null;
  originPlace: string | null;
  foundedYear: number | null;
  isPublic: boolean;
  allowPublicTree: boolean;
  seoTitle: string | null;
  seoDescription: string | null;
  /** The current authenticated user's role in this family (null if unauthenticated) */
  userAccess: FamilyAccessRole | null;
}

/** Lightweight family shape used in listings and cards. */
export interface FamilySummaryDto {
  id: Id;
  name: string;
  slug: string;
  description: string | null;
  originPlace: string | null;
  isPublic: boolean;
  allowPublicTree: boolean;
  memberCount: number;
  /** Populated in admin context */
  ownerEmail: string | null;
}

export interface CreateFamilyRequestDto {
  name: string;
  slug: string;
  description?: string;
  originPlace?: string;
  isPublic: boolean;
}

export interface UpdateFamilyRequestDto {
  name: string;
  slug: string;
  description?: string;
  originPlace?: string;
  foundedYear?: number;
  isPublic: boolean;
  allowPublicTree: boolean;
  seoTitle?: string;
  seoDescription?: string;
}

export interface FamilyFilterRequest extends BaseFilterRequest {
  isPublic?: boolean;
}

// ─── Family Access / Collaborators ───────────────────────────────────────────

export interface FamilyAccessDto extends BaseDto {
  familyId: Id;
  userId: Id;
  email: string;
  firstName: string;
  lastName: string;
  role: FamilyAccessRole;
  grantedAt: string;
}

export interface UpdateFamilyAccessRequestDto {
  role: FamilyAccessRole;
}

// ─── Family Invitations ───────────────────────────────────────────────────────

export interface FamilyInvitationDto {
  id: Id;
  familyId: Id;
  familyName: string;
  invitedEmail: string;
  role: FamilyAccessRole;
  status: InvitationStatus;
  expiresAt: string;
  dateCreated: string;
}

export interface InviteUserToFamilyRequestDto {
  email: string;
  role: FamilyAccessRole;
}
