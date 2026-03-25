import { apiClient } from './client';
import type { Id } from '@/types/base.types';
import type { FilterList } from '@/types/api.types';
import type {
  PersonDto,
  PersonSummaryDto,
  CreatePersonRequestDto,
  UpdatePersonRequestDto,
  PersonFilterRequest,
} from '@/types/person.types';
import type {
  PersonTreeGraphDto,
  PersonTreeFilterRequest,
} from '@/types/tree.types';

export const personsApi = {
  getByFamily: async (
    familyId: Id,
    params?: PersonFilterRequest,
  ): Promise<FilterList<PersonSummaryDto>> => {
    const res = await apiClient.get<FilterList<PersonSummaryDto>>(
      `/api/families/${familyId}/members`,
      { params },
    );
    return res.data;
  },

  getById: async (familyId: Id, personId: Id): Promise<PersonDto> => {
    const res = await apiClient.get<PersonDto>(
      `/api/families/${familyId}/members/${personId}`,
    );
    return res.data;
  },

  getParents: async (personId: Id): Promise<PersonSummaryDto[]> => {
    const res = await apiClient.get<PersonSummaryDto[]>(
      `/api/persons/${personId}/parents`,
    );
    return res.data;
  },

  getChildren: async (personId: Id): Promise<PersonSummaryDto[]> => {
    const res = await apiClient.get<PersonSummaryDto[]>(
      `/api/persons/${personId}/children`,
    );
    return res.data;
  },

  getGraph: async (
    personId: Id,
    params?: PersonTreeFilterRequest,
  ): Promise<PersonTreeGraphDto> => {
    const res = await apiClient.get<PersonTreeGraphDto>(
      `/api/persons/${personId}/graph`,
      { params },
    );
    return res.data;
  },

  create: async (
    familyId: Id,
    data: CreatePersonRequestDto,
  ): Promise<PersonDto> => {
    const res = await apiClient.post<PersonDto>(
      `/api/families/${familyId}/members`,
      data,
    );
    return res.data;
  },

  update: async (
    familyId: Id,
    personId: Id,
    data: UpdatePersonRequestDto,
  ): Promise<PersonDto> => {
    const res = await apiClient.put<PersonDto>(
      `/api/families/${familyId}/members/${personId}`,
      data,
    );
    return res.data;
  },

  delete: async (familyId: Id, personId: Id): Promise<void> => {
    await apiClient.delete(`/api/families/${familyId}/members/${personId}`);
  },
};
