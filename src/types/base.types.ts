// ─── Shared primitives ────────────────────────────────────────────────────────

/** All backend entity IDs are numeric. */
export type Id = number;

/**
 * All persistent backend entities extend this base.
 * Fields map 1-to-1 with the backend BaseDto.
 */
export interface BaseDto {
  id: Id;
  dateCreated: string;
  ownerId: Id;
  itemOrder: number | null;
  archived: boolean;
}

// ─── Generic list wrapper (backend FilterList<T>) ─────────────────────────────

export interface FilterList<T> {
  items: T[];
  totalCount: number;
  page: number;
  perPage: number;
}

// ─── Generic filter request (backend BaseFilterRequest) ───────────────────────

export interface BaseFilterRequest {
  page?: number;
  perPage?: number;
  searchTerm?: string;
}

// ─── Enums ────────────────────────────────────────────────────────────────────

/**
 * Maps to backend Gender enum.
 * 0 = Unknown, 1 = Male, 2 = Female
 */
export enum Gender {
  Unknown = 0,
  Male = 1,
  Female = 2,
}

/**
 * Maps to backend RelationshipType enum.
 * 0 = Parent, 1 = Child, 2 = Sibling,
 * 3 = AdoptiveParent, 4 = AdoptiveChild, 5 = Guardian
 */
export enum RelationshipType {
  Unknown = 0,
  Parent = 1,
  Child = 2,
  Sibling = 3,
  AdoptiveParent = 4,
  Guardian = 5,
}

/**
 * Maps to backend FamilyAccessRole enum.
 * 1 = Owner, 2 = Editor, 3 = ReadOnly
 */
export enum FamilyAccessRole {
  Owner = 1,
  Editor = 2,
  ReadOnly = 3,
}

/**
 * Maps to backend InvitationStatus enum.
 * 1 = Pending, 2 = Accepted, 3 = Expired, 4 = Revoked
 */
export enum InvitationStatus {
  Pending = 1,
  Accepted = 2,
  Expired = 3,
  Revoked = 4,
}

// ─── Display helpers ──────────────────────────────────────────────────────────

export const GENDER_LABELS: Record<Gender, string> = {
  [Gender.Unknown]: 'Nepoznato',
  [Gender.Male]: 'Muško',
  [Gender.Female]: 'Žensko',
};

export const RELATIONSHIP_TYPE_LABELS: Record<RelationshipType, string> = {
  [RelationshipType.Unknown]: 'Nepoznato',
  [RelationshipType.Parent]: 'Roditelj',
  [RelationshipType.Child]: 'Dete',
  [RelationshipType.Sibling]: 'Brat/Sestra',
  [RelationshipType.AdoptiveParent]: 'Usvojilac',
  [RelationshipType.Guardian]: 'Staratelj',
};

export const FAMILY_ACCESS_ROLE_LABELS: Record<FamilyAccessRole, string> = {
  [FamilyAccessRole.Owner]: 'Vlasnik',
  [FamilyAccessRole.Editor]: 'Urednik',
  [FamilyAccessRole.ReadOnly]: 'Čitalac',
};

export const INVITATION_STATUS_LABELS: Record<InvitationStatus, string> = {
  [InvitationStatus.Pending]: 'Na čekanju',
  [InvitationStatus.Accepted]: 'Prihvaćen',
  [InvitationStatus.Expired]: 'Istekao',
  [InvitationStatus.Revoked]: 'Povučen',
};
