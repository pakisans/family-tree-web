import { apiClient } from './client';
import type { Id } from '@/types/base.types';
import type { FilterList } from '@/types/api.types';
import type {
  FamilyDto,
  FamilySummaryDto,
  CreateFamilyRequestDto,
  UpdateFamilyRequestDto,
  FamilyFilterRequest,
  FamilyAccessDto,
  UpdateFamilyAccessRequestDto,
  FamilyInvitationDto,
  InviteUserToFamilyRequestDto,
} from '@/types/family.types';

export const familiesApi = {
  // ── My families ───────────────────────────────────────────────────────────

  /** GET /api/families — authenticated user's accessible families */
  getMyFamilies: async (): Promise<FilterList<FamilySummaryDto>> => {
    const res = await apiClient.get<FilterList<FamilySummaryDto>>('/api/families');
    return res.data;
  },

  // ── Public listing ────────────────────────────────────────────────────────

  // ── Detail ────────────────────────────────────────────────────────────────

  /** GET /api/families/{id} */
  getById: async (id: Id): Promise<FamilyDto> => {
    const res = await apiClient.get<FamilyDto>(`/api/families/${id}`);
    return res.data;
  },

  // ── Mutations ─────────────────────────────────────────────────────────────

  /** POST /api/families */
  create: async (data: CreateFamilyRequestDto): Promise<FamilyDto> => {
    const res = await apiClient.post<FamilyDto>('/api/families', data);
    return res.data;
  },

  /** PUT /api/families/{id} */
  update: async (id: Id, data: UpdateFamilyRequestDto): Promise<FamilyDto> => {
    const res = await apiClient.put<FamilyDto>(`/api/families/${id}`, data);
    return res.data;
  },

  /** DELETE /api/families/{id} */
  delete: async (id: Id): Promise<void> => {
    await apiClient.delete(`/api/families/${id}`);
  },

  /** PATCH /api/families/archive/{id} */
  archive: async (id: Id): Promise<void> => {
    await apiClient.patch(`/api/families/archive/${id}`);
  },

  /** PATCH /api/families/unarchive/{id} */
  unarchive: async (id: Id): Promise<void> => {
    await apiClient.patch(`/api/families/unarchive/${id}`);
  },

  // ── Collaborators / Access ────────────────────────────────────────────────

  /** GET /api/families/{familyId}/access */
  getCollaborators: async (familyId: Id): Promise<FilterList<FamilyAccessDto>> => {
    const res = await apiClient.get<FilterList<FamilyAccessDto>>(`/api/families/${familyId}/access`);
    return res.data;
  },

  /** PUT /api/families/{familyId}/access/{userId} */
  updateCollaboratorRole: async (
    familyId: Id,
    userId: Id,
    data: UpdateFamilyAccessRequestDto
  ): Promise<FamilyAccessDto> => {
    const res = await apiClient.put<FamilyAccessDto>(
      `/api/families/${familyId}/access/${userId}`,
      data
    );
    return res.data;
  },

  /** DELETE /api/families/{familyId}/access/{userId} */
  removeCollaborator: async (familyId: Id, userId: Id): Promise<void> => {
    await apiClient.delete(`/api/families/${familyId}/access/${userId}`);
  },

  // ── Invitations ───────────────────────────────────────────────────────────

  /** GET /api/families/{familyId}/invitations */
  getInvitations: async (familyId: Id): Promise<FilterList<FamilyInvitationDto>> => {
    const res = await apiClient.get<FilterList<FamilyInvitationDto>>(
      `/api/families/${familyId}/invitations`
    );
    return res.data;
  },

  /** POST /api/families/{familyId}/invitations */
  invite: async (
    familyId: Id,
    data: InviteUserToFamilyRequestDto
  ): Promise<FamilyInvitationDto> => {
    const res = await apiClient.post<FamilyInvitationDto>(
      `/api/families/${familyId}/invitations`,
      data
    );
    return res.data;
  },

  /** DELETE /api/families/{familyId}/invitations/{invitationId} */
  revokeInvitation: async (familyId: Id, invitationId: Id): Promise<void> => {
    await apiClient.delete(`/api/families/${familyId}/invitations/${invitationId}`);
  },

  // ── Admin ─────────────────────────────────────────────────────────────────

  /** GET /api/admin/families */
  adminListAll: async (params?: FamilyFilterRequest): Promise<FilterList<FamilySummaryDto>> => {
    const res = await apiClient.get<FilterList<FamilySummaryDto>>('/api/admin/families', { params });
    return res.data;
  },
};
