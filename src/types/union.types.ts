import type { Id, BaseDto, BaseFilterRequest } from './base.types';
import type { PersonSummaryDto } from './person.types';

export interface UnionDto extends BaseDto {
  person1Id: Id;
  person2Id: Id;
  startDate: string | null;
  endDate: string | null;
  isActive: boolean;
  notes: string | null;
}

export interface UnionSummaryDto {
  unionId: Id;
  partner: PersonSummaryDto;
  startDate: string | null;
  endDate: string | null;
  isActive: boolean;
  notes: string | null;
}

export interface CreateUnionRequestDto {
  person1Id: Id;
  person2Id: Id;
  startDate?: string | null;
  endDate?: string | null;
  isActive: boolean;
  notes?: string | null;
}

export interface UpdateUnionRequestDto {
  person1Id: Id;
  person2Id: Id;
  startDate?: string | null;
  endDate?: string | null;
  isActive: boolean;
  notes?: string | null;
}

export interface UnionFilterRequest extends BaseFilterRequest {
  personId?: Id;
}
