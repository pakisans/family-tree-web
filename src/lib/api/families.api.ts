import { apiClient } from './client';
import type { Id } from '@/types/base.types';
import type { FilterList } from '@/types/api.types';
import type {
  FamilyDto,
  CreateFamilyRequestDto,
  UpdateFamilyRequestDto,
  FamilyFilterRequest,
  FamilyAccessDto,
  FamilyInvitationDto,
  InviteUserToFamilyRequestDto,
} from '@/types/family.types';
import type { PersonTreeGraphDto } from '@/types/tree.types';

export const familiesApi = {
  getMyFamilies: async (): Promise<FilterList<FamilyDto>> => {
    const res = await apiClient.get<FilterList<FamilyDto>>('/api/families');
    return res.data;
  },

  getGraph: async (id: Id): Promise<PersonTreeGraphDto> => {
    const res = await apiClient.get<PersonTreeGraphDto>(
      `/api/families/${id}/graph`,
    );
    return res.data;
  },

  getById: async (id: Id): Promise<FamilyDto> => {
    const res = await apiClient.get<FamilyDto>(`/api/families/${id}`);
    return res.data;
  },

  create: async (data: CreateFamilyRequestDto): Promise<FamilyDto> => {
    const res = await apiClient.post<FamilyDto>('/api/families', data);
    return res.data;
  },

  update: async (id: Id, data: UpdateFamilyRequestDto): Promise<FamilyDto> => {
    const res = await apiClient.put<FamilyDto>(`/api/families/${id}`, data);
    return res.data;
  },

  delete: async (id: Id): Promise<void> => {
    await apiClient.delete(`/api/families/${id}`);
  },

  archive: async (id: Id): Promise<void> => {
    await apiClient.patch(`/api/families/archive/${id}`);
  },

  unarchive: async (id: Id): Promise<void> => {
    await apiClient.patch(`/api/families/unarchive/${id}`);
  },

  getCollaborators: async (familyId: Id): Promise<FamilyAccessDto[]> => {
    const res = await apiClient.get<FamilyAccessDto[]>(
      `/api/families/${familyId}/collaborators`,
    );
    return res.data;
  },

  removeCollaborator: async (
    familyId: Id,
    collaboratorId: Id,
  ): Promise<void> => {
    await apiClient.delete(
      `/api/families/${familyId}/collaborators/${collaboratorId}`,
    );
  },

  getInvitations: async (familyId: Id): Promise<FamilyInvitationDto[]> => {
    const res = await apiClient.get<FamilyInvitationDto[]>(
      `/api/families/${familyId}/invitations`,
    );
    return res.data;
  },

  invite: async (
    familyId: Id,
    data: InviteUserToFamilyRequestDto,
  ): Promise<void> => {
    await apiClient.post(`/api/families/${familyId}/invitations`, data);
  },

  revokeInvitation: async (familyId: Id, invitationId: Id): Promise<void> => {
    await apiClient.delete(
      `/api/families/${familyId}/invitations/${invitationId}`,
    );
  },

  adminListAll: async (
    params?: FamilyFilterRequest,
  ): Promise<FilterList<FamilyDto>> => {
    const res = await apiClient.get<FilterList<FamilyDto>>('/api/families', {
      params,
    });
    return res.data;
  },
};
