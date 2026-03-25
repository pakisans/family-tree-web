import type { Id, BaseDto, BaseFilterRequest } from './base.types';
import { RelationshipType } from './base.types';

export { RelationshipType };

export interface RelationshipDto extends BaseDto {
  fromPersonId: Id;
  toPersonId: Id;
  relationshipType: RelationshipType;
  notes: string | null;
}

export interface CreateRelationshipRequestDto {
  fromPersonId: Id;
  toPersonId: Id;
  relationshipType: RelationshipType;
  notes?: string | null;
}

export interface UpdateRelationshipRequestDto {
  fromPersonId: Id;
  toPersonId: Id;
  relationshipType: RelationshipType;
  notes?: string | null;
}

export interface RelationshipFilterRequest extends BaseFilterRequest {
  fromPersonId?: Id;
  toPersonId?: Id;
}
