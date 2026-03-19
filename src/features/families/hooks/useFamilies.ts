import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { toast } from 'sonner';
import { queryKeys } from '@/lib/api/queryKeys';
import { familiesApi } from '@/lib/api/families.api';
import { getErrorMessage } from '@/lib/errors/messages';
import type { Id } from '@/types/base.types';
import type { CreateFamilyRequestDto, UpdateFamilyRequestDto } from '@/types/family.types';

export function useFamilies() {
  return useQuery({
    queryKey: queryKeys.families.list(),
    queryFn: familiesApi.getMyFamilies,
  });
}

export function useFamily(id: Id) {
  return useQuery({
    queryKey: queryKeys.families.detail(id),
    queryFn: () => familiesApi.getById(id),
    enabled: !!id,
  });
}

export function useCreateFamily() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (data: CreateFamilyRequestDto) => familiesApi.create(data),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: queryKeys.families.list() });
    },
    onError: (error) => {
      toast.error(getErrorMessage(error, 'Greška pri kreiranju porodice.'));
    },
  });
}

export function useUpdateFamily(id: Id) {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (data: UpdateFamilyRequestDto) => familiesApi.update(id, data),
    onSuccess: (updated) => {
      qc.setQueryData(queryKeys.families.detail(id), updated);
      qc.invalidateQueries({ queryKey: queryKeys.families.list() });
    },
    onError: (error) => {
      toast.error(getErrorMessage(error, 'Greška pri ažuriranju porodice.'));
    },
  });
}

export function useDeleteFamily() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (id: Id) => familiesApi.delete(id),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: queryKeys.families.list() });
    },
    onError: (error) => {
      toast.error(getErrorMessage(error, 'Greška pri brisanju porodice.'));
    },
  });
}
