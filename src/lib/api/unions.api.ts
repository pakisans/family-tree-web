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
  getByFamily: async (
    _familyId: Id,
    params?: Omit<UnionFilterRequest, 'familyId'>,
  ): Promise<FilterList<UnionDto>> => {
    const res = await apiClient.get<FilterList<UnionDto>>('/api/unions', {
      params,
    });
    return res.data;
  },

  getById: async (id: Id): Promise<UnionDto> => {
    const res = await apiClient.get<UnionDto>(`/api/unions/${id}`);
    return res.data;
  },

  getPartners: async (personId: Id): Promise<UnionSummaryDto[]> => {
    const res = await apiClient.get<UnionSummaryDto[]>(
      `/api/unions/person/${personId}/partners`,
    );
    return res.data;
  },

  create: async (data: CreateUnionRequestDto): Promise<UnionDto> => {
    const res = await apiClient.post<UnionDto>('/api/unions', data);
    return res.data;
  },

  update: async (id: Id, data: UpdateUnionRequestDto): Promise<UnionDto> => {
    const res = await apiClient.put<UnionDto>(`/api/unions/${id}`, data);
    return res.data;
  },

  delete: async (id: Id): Promise<void> => {
    await apiClient.delete(`/api/unions/${id}`);
  },
};
