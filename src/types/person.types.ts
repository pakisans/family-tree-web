import type { Id, BaseDto, BaseFilterRequest } from './base.types';
import { Gender } from './base.types';

// Re-export so consumers can import Gender from person.types
export { Gender };

// ─── Person ───────────────────────────────────────────────────────────────────

export interface PersonDto extends BaseDto {
  familyId: Id;
  firstName: string;
  lastName: string | null;
  birthDate: string | null;
  deathDate: string | null;
  gender: Gender;
  birthPlace: string | null;
  deathPlace: string | null;
  biography: string | null;
  isPublic: boolean;
}

/** Lightweight shape used in lists, cards, tree nodes, relationship/union context. */
export interface PersonSummaryDto {
  id: Id;
  familyId: Id;
  firstName: string;
  lastName: string | null;
  birthDate: string | null;
  deathDate: string | null;
  gender: Gender;
  birthPlace: string | null;
  isPublic: boolean;
}

// ─── Request DTOs ─────────────────────────────────────────────────────────────

export interface CreatePersonRequestDto {
  familyId: Id;
  firstName: string;
  lastName?: string;
  birthDate?: string;
  deathDate?: string;
  gender: Gender;
  birthPlace?: string;
  deathPlace?: string;
  biography?: string;
  isPublic?: boolean;
}

export interface UpdatePersonRequestDto {
  firstName: string;
  lastName?: string;
  birthDate?: string;
  deathDate?: string;
  gender: Gender;
  birthPlace?: string;
  deathPlace?: string;
  biography?: string;
  isPublic: boolean;
}

export interface PersonFilterRequest extends BaseFilterRequest {
  familyId?: Id;
  gender?: Gender;
  isPublic?: boolean;
}
