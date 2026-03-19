import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { toast } from 'sonner';
import { unionsApi } from '@/lib/api/unions.api';
import { queryKeys } from '@/lib/api/queryKeys';
import { getErrorMessage } from '@/lib/errors/messages';
import type { Id } from '@/types/base.types';
import type { CreateUnionRequestDto, UpdateUnionRequestDto } from '@/types/union.types';

export function useUnions(familyId: Id) {
  return useQuery({
    queryKey: queryKeys.unions.list(familyId),
    queryFn: () => unionsApi.getByFamily(familyId),
    enabled: !!familyId,
  });
}

export function useCreateUnion(familyId: Id) {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (data: CreateUnionRequestDto) => unionsApi.create(data),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: queryKeys.unions.list(familyId) });
    },
    onError: (error) => {
      toast.error(getErrorMessage(error, 'Greška pri dodavanju partnerstva.'));
    },
  });
}

export function useUpdateUnion(familyId: Id) {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: ({ id, data }: { id: Id; data: UpdateUnionRequestDto }) =>
      unionsApi.update(id, data),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: queryKeys.unions.list(familyId) });
    },
    onError: (error) => {
      toast.error(getErrorMessage(error, 'Greška pri ažuriranju partnerstva.'));
    },
  });
}

export function useDeleteUnion(familyId: Id) {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (id: Id) => unionsApi.delete(id),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: queryKeys.unions.list(familyId) });
    },
    onError: (error) => {
      toast.error(getErrorMessage(error, 'Greška pri brisanju partnerstva.'));
    },
  });
}
