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
import type { PersonTreeGraphDto, PersonTreeFilterRequest } from '@/types/tree.types';

export const personsApi = {
  // ── List ──────────────────────────────────────────────────────────────────

  /** GET /api/families/{familyId}/members */
  getByFamily: async (
    familyId: Id,
    params?: PersonFilterRequest
  ): Promise<FilterList<PersonSummaryDto>> => {
    const res = await apiClient.get<FilterList<PersonSummaryDto>>(
      `/api/families/${familyId}/members`,
      { params }
    );
    return res.data;
  },

  // ── Detail ────────────────────────────────────────────────────────────────

  /** GET /api/families/{familyId}/members/{personId} */
  getById: async (familyId: Id, personId: Id): Promise<PersonDto> => {
    const res = await apiClient.get<PersonDto>(
      `/api/families/${familyId}/members/${personId}`
    );
    return res.data;
  },

  /** GET /api/families/{familyId}/members/{personId}/parents */
  getParents: async (familyId: Id, personId: Id): Promise<FilterList<PersonSummaryDto>> => {
    const res = await apiClient.get<FilterList<PersonSummaryDto>>(
      `/api/families/${familyId}/members/${personId}/parents`
    );
    return res.data;
  },

  /** GET /api/families/{familyId}/members/{personId}/children */
  getChildren: async (familyId: Id, personId: Id): Promise<FilterList<PersonSummaryDto>> => {
    const res = await apiClient.get<FilterList<PersonSummaryDto>>(
      `/api/families/${familyId}/members/${personId}/children`
    );
    return res.data;
  },

  // ── Graph ─────────────────────────────────────────────────────────────────

  /** GET /api/persons/{personId}/graph */
  getGraph: async (
    personId: Id,
    params?: PersonTreeFilterRequest
  ): Promise<PersonTreeGraphDto> => {
    const res = await apiClient.get<PersonTreeGraphDto>(
      `/api/persons/${personId}/graph`,
      { params }
    );
    return res.data;
  },

  // ── Mutations ─────────────────────────────────────────────────────────────

  /** POST /api/families/{familyId}/members */
  create: async (familyId: Id, data: CreatePersonRequestDto): Promise<PersonDto> => {
    const res = await apiClient.post<PersonDto>(
      `/api/families/${familyId}/members`,
      data
    );
    return res.data;
  },

  /** PUT /api/families/{familyId}/members/{personId} */
  update: async (
    familyId: Id,
    personId: Id,
    data: UpdatePersonRequestDto
  ): Promise<PersonDto> => {
    const res = await apiClient.put<PersonDto>(
      `/api/families/${familyId}/members/${personId}`,
      data
    );
    return res.data;
  },

  /** DELETE /api/families/{familyId}/members/{personId} */
  delete: async (familyId: Id, personId: Id): Promise<void> => {
    await apiClient.delete(`/api/families/${familyId}/members/${personId}`);
  },
};
