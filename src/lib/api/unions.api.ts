import { apiClient } from './client';
import type { Id } from '@/types/base.types';
import type { FilterList } from '@/types/api.types';
import type {
  UnionDto,
  UnionSummaryDto,
  CreateUnionRequestDto,
  UpdateUnionRequestDto,
  UnionFilterRequest,
} from '@/types/union.types';

export const unionsApi = {
  // ── List ──────────────────────────────────────────────────────────────────

  /** GET /api/unions?familyId={familyId} */
  getByFamily: async (
    familyId: Id,
    params?: UnionFilterRequest
  ): Promise<FilterList<UnionDto>> => {
    const res = await apiClient.get<FilterList<UnionDto>>('/api/unions', {
      params: { familyId, ...params },
    });
    return res.data;
  },

  /** GET /api/unions/{id} */
  getById: async (id: Id): Promise<UnionDto> => {
    const res = await apiClient.get<UnionDto>(`/api/unions/${id}`);
    return res.data;
  },

  /** GET /api/unions/person/{personId}/partners */
  getPartners: async (personId: Id): Promise<FilterList<UnionSummaryDto>> => {
    const res = await apiClient.get<FilterList<UnionSummaryDto>>(
      `/api/unions/person/${personId}/partners`
    );
    return res.data;
  },

  // ── Mutations ─────────────────────────────────────────────────────────────

  /** POST /api/unions */
  create: async (data: CreateUnionRequestDto): Promise<UnionDto> => {
    const res = await apiClient.post<UnionDto>('/api/unions', data);
    return res.data;
  },

  /** PUT /api/unions/{id} */
  update: async (id: Id, data: UpdateUnionRequestDto): Promise<UnionDto> => {
    const res = await apiClient.put<UnionDto>(`/api/unions/${id}`, data);
    return res.data;
  },

  /** DELETE /api/unions/{id} */
  delete: async (id: Id): Promise<void> => {
    await apiClient.delete(`/api/unions/${id}`);
  },
};
