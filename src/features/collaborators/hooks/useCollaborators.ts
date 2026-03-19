import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { toast } from 'sonner';
import { familiesApi } from '@/lib/api/families.api';
import { queryKeys } from '@/lib/api/queryKeys';
import { getErrorMessage } from '@/lib/errors/messages';
import type { Id } from '@/types/base.types';
import type { InviteUserToFamilyRequestDto } from '@/types/family.types';

export function useCollaborators(familyId: Id) {
  return useQuery({
    queryKey: queryKeys.families.collaborators(familyId),
    queryFn: () => familiesApi.getCollaborators(familyId),
    enabled: !!familyId,
  });
}

export function useInviteCollaborator(familyId: Id) {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (data: InviteUserToFamilyRequestDto) => familiesApi.invite(familyId, data),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: queryKeys.families.invitations(familyId) });
    },
    onError: (error) => {
      toast.error(getErrorMessage(error, 'Greška pri slanju pozivnice.'));
    },
  });
}

export function useRemoveCollaborator(familyId: Id) {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (userId: Id) => familiesApi.removeCollaborator(familyId, userId),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: queryKeys.families.collaborators(familyId) });
    },
    onError: (error) => {
      toast.error(getErrorMessage(error, 'Greška pri uklanjanju saradnika.'));
    },
  });
}
