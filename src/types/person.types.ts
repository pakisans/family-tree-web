import type { Id, BaseDto, BaseFilterRequest } from './base.types';
import { Gender } from './base.types';

export { Gender };

export interface PersonDto extends BaseDto {
  familyId: Id | null;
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

export interface PersonSummaryDto {
  id: Id;
  familyId: Id | null;
  firstName: string;
  lastName: string | null;
  birthDate: string | null;
  deathDate: string | null;
  gender: Gender;
  birthPlace: string | null;
  isPublic: boolean;
}

export interface CreatePersonRequestDto {
  firstName: string;
  lastName?: string | null;
  birthDate?: string | null;
  deathDate?: string | null;
  gender: Gender;
  birthPlace?: string | null;
  deathPlace?: string | null;
  biography?: string | null;
  isPublic?: boolean;
}

export interface UpdatePersonRequestDto {
  firstName: string;
  lastName?: string | null;
  birthDate?: string | null;
  deathDate?: string | null;
  gender: Gender;
  birthPlace?: string | null;
  deathPlace?: string | null;
  biography?: string | null;
  isPublic: boolean;
}

export interface PersonFilterRequest extends BaseFilterRequest {
  familyId?: Id;
  gender?: Gender;
  isPublic?: boolean;
}
