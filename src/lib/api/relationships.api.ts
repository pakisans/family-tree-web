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
  getByFamily: async (
    _familyId: Id,
    params?: Omit<RelationshipFilterRequest, 'familyId'>,
  ): Promise<FilterList<RelationshipDto>> => {
    const res = await apiClient.get<FilterList<RelationshipDto>>(
      '/api/relationships',
      {
        params,
      },
    );
    return res.data;
  },

  getById: async (id: Id): Promise<RelationshipDto> => {
    const res = await apiClient.get<RelationshipDto>(
      `/api/relationships/${id}`,
    );
    return res.data;
  },

  create: async (
    data: CreateRelationshipRequestDto,
  ): Promise<RelationshipDto> => {
    const res = await apiClient.post<RelationshipDto>(
      '/api/relationships',
      data,
    );
    return res.data;
  },

  update: async (
    id: Id,
    data: UpdateRelationshipRequestDto,
  ): Promise<RelationshipDto> => {
    const res = await apiClient.put<RelationshipDto>(
      `/api/relationships/${id}`,
      data,
    );
    return res.data;
  },

  delete: async (id: Id): Promise<void> => {
    await apiClient.delete(`/api/relationships/${id}`);
  },
};
