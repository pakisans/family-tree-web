import type { Id, BaseDto, BaseFilterRequest } from './base.types';
import { RelationshipType } from './base.types';

// Re-export so consumers can import RelationshipType from relationship.types
export { RelationshipType };

// ─── Relationship ─────────────────────────────────────────────────────────────

export interface RelationshipDto extends BaseDto {
  familyId: Id;
  fromPersonId: Id;
  fromPersonName: string;
  toPersonId: Id;
  toPersonName: string;
  type: RelationshipType;
  notes: string | null;
}

// ─── Request DTOs ─────────────────────────────────────────────────────────────

export interface CreateRelationshipRequestDto {
  familyId: Id;
  fromPersonId: Id;
  toPersonId: Id;
  relationshipType: RelationshipType;
  notes?: string;
}

export interface UpdateRelationshipRequestDto {
  relationshipType: RelationshipType;
  notes?: string;
}

export interface RelationshipFilterRequest extends BaseFilterRequest {
  familyId?: Id;
  personId?: Id;
}
