import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { toast } from 'sonner';
import { relationshipsApi } from '@/lib/api/relationships.api';
import { queryKeys } from '@/lib/api/queryKeys';
import { getErrorMessage } from '@/lib/errors/messages';
import type { Id } from '@/types/base.types';
import type { CreateRelationshipRequestDto } from '@/types/relationship.types';

export function useRelationships(familyId: Id) {
  return useQuery({
    queryKey: queryKeys.relationships.list(familyId),
    queryFn: () => relationshipsApi.getByFamily(familyId),
    enabled: !!familyId,
  });
}

export function useRelationship(id: Id) {
  return useQuery({
    queryKey: queryKeys.relationships.detail(id),
    queryFn: () => relationshipsApi.getById(id),
    enabled: !!id,
  });
}

export function useCreateRelationship(familyId: Id) {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (data: CreateRelationshipRequestDto) => relationshipsApi.create(data),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: queryKeys.relationships.list(familyId) });
    },
    onError: (error) => {
      toast.error(getErrorMessage(error, 'Greška pri dodavanju srodstva.'));
    },
  });
}

export function useDeleteRelationship(familyId: Id) {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (id: Id) => relationshipsApi.delete(id),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: queryKeys.relationships.list(familyId) });
    },
    onError: (error) => {
      toast.error(getErrorMessage(error, 'Greška pri brisanju srodstva.'));
    },
  });
}
