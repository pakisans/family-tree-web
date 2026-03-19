import { apiClient } from './client';
import type { Id } from '@/types/base.types';
import type { FilterList } from '@/types/api.types';
import type {
  RelationshipDto,
  CreateRelationshipRequestDto,
  UpdateRelationshipRequestDto,
  RelationshipFilterRequest,
} from '@/types/relationship.types';

export const relationshipsApi = {
  // ── List ──────────────────────────────────────────────────────────────────

  /** GET /api/relationships?familyId={familyId} */
  getByFamily: async (
    familyId: Id,
    params?: RelationshipFilterRequest
  ): Promise<FilterList<RelationshipDto>> => {
    const res = await apiClient.get<FilterList<RelationshipDto>>('/api/relationships', {
      params: { familyId, ...params },
    });
    return res.data;
  },

  /** GET /api/relationships/{id} */
  getById: async (id: Id): Promise<RelationshipDto> => {
    const res = await apiClient.get<RelationshipDto>(`/api/relationships/${id}`);
    return res.data;
  },

  // ── Mutations ─────────────────────────────────────────────────────────────

  /** POST /api/relationships */
  create: async (data: CreateRelationshipRequestDto): Promise<RelationshipDto> => {
    const res = await apiClient.post<RelationshipDto>('/api/relationships', data);
    return res.data;
  },

  /** PUT /api/relationships/{id} */
  update: async (id: Id, data: UpdateRelationshipRequestDto): Promise<RelationshipDto> => {
    const res = await apiClient.put<RelationshipDto>(`/api/relationships/${id}`, data);
    return res.data;
  },

  /** DELETE /api/relationships/{id} */
  delete: async (id: Id): Promise<void> => {
    await apiClient.delete(`/api/relationships/${id}`);
  },
};
