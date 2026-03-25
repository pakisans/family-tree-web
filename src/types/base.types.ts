export type Id = number;

export interface BaseDto {
  id: Id;
  dateCreated: string;
  ownerId: Id | null;
  itemOrder: number | null;
  archived: boolean;
}

export interface FilterList<T> {
  items: T[];
  totalCount: number;
  page: number;
  perPage: number;
}

export interface BaseFilterRequest {
  page?: number;
  perPage?: number;
  term?: string;
}

export enum Gender {
  Unknown = 0,
  Male = 1,
  Female = 2,
}

export enum RelationshipType {
  Unknown = 0,
  Parent = 1,
  Child = 2,
  Sibling = 3,
  AdoptiveParent = 4,
  Guardian = 5,
}

export enum FamilyAccessRole {
  Owner = 1,
  Editor = 2,
  ReadOnly = 3,
}

export enum InvitationStatus {
  Pending = 1,
  Accepted = 2,
  Revoked = 3,
  Expired = 4,
}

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
  [InvitationStatus.Revoked]: 'Povučen',
  [InvitationStatus.Expired]: 'Istekao',
};
