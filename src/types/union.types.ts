import type { Id, BaseDto, BaseFilterRequest } from './base.types';
import type { PersonSummaryDto } from './person.types';

// ─── Union ────────────────────────────────────────────────────────────────────

export interface UnionDto extends BaseDto {
  familyId: Id;
  person1Id: Id;
  person1: PersonSummaryDto;
  person2Id: Id;
  person2: PersonSummaryDto;
  startDate: string | null;
  endDate: string | null;
  isActive: boolean;
  notes: string | null;
}

/** Lightweight shape used in lists and partner lookups. */
export interface UnionSummaryDto {
  id: Id;
  familyId: Id;
  person1Id: Id;
  person1FirstName: string;
  person1LastName: string | null;
  person2Id: Id;
  person2FirstName: string;
  person2LastName: string | null;
  isActive: boolean;
  startDate: string | null;
}

// ─── Request DTOs ─────────────────────────────────────────────────────────────

export interface CreateUnionRequestDto {
  familyId: Id;
  person1Id: Id;
  person2Id: Id;
  startDate?: string;
  endDate?: string;
  isActive: boolean;
  notes?: string;
}

export interface UpdateUnionRequestDto {
  startDate?: string;
  endDate?: string;
  isActive: boolean;
  notes?: string;
}

export interface UnionFilterRequest extends BaseFilterRequest {
  familyId?: Id;
  personId?: Id;
}
