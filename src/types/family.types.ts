import type { Id, BaseDto, BaseFilterRequest } from './base.types';
import { FamilyAccessRole, InvitationStatus } from './base.types';

export { FamilyAccessRole, InvitationStatus };

export interface FamilyDto extends BaseDto {
  name: string;
  slug: string;
  description: string | null;
  originPlace: string | null;
  isPublic: boolean;
  allowPublicTree: boolean;
  seoTitle: string | null;
  seoDescription: string | null;
}

export interface CreateFamilyRequestDto {
  name: string;
  slug: string;
  description?: string | null;
  originPlace?: string | null;
  isPublic: boolean;
  allowPublicTree?: boolean;
  seoTitle?: string | null;
  seoDescription?: string | null;
}

export interface UpdateFamilyRequestDto {
  name: string;
  slug: string;
  description?: string | null;
  originPlace?: string | null;
  isPublic: boolean;
  allowPublicTree: boolean;
  seoTitle?: string | null;
  seoDescription?: string | null;
}

export interface FamilyFilterRequest extends BaseFilterRequest {
  isPublic?: boolean;
}

export interface FamilyAccessDto {
  id: Id;
  familyId: Id;
  userId: Id;
  userEmail: string;
  userFirstName: string;
  userLastName: string;
  accessRole: FamilyAccessRole;
  acceptedAt: string | null;
  invitedByUserId: Id | null;
  isActive: boolean;
}

export interface FamilyInvitationDto {
  id: Id;
  familyId: Id;
  email: string;
  accessRole: FamilyAccessRole;
  token: string;
  expiresAt: string;
  invitedByUserId: Id | null;
  status: InvitationStatus;
  acceptedAt: string | null;
  dateCreated: string;
}

export interface InviteUserToFamilyRequestDto {
  email: string;
  accessRole: FamilyAccessRole;
}
