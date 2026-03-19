import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { toast } from 'sonner';
import { queryKeys } from '@/lib/api/queryKeys';
import { personsApi } from '@/lib/api/persons.api';
import { getErrorMessage } from '@/lib/errors/messages';
import type { Id } from '@/types/base.types';
import type { CreatePersonRequestDto, UpdatePersonRequestDto } from '@/types/person.types';

export function usePersons(familyId: Id) {
  return useQuery({
    queryKey: queryKeys.persons.list(familyId),
    queryFn: () => personsApi.getByFamily(familyId),
    enabled: !!familyId,
  });
}

export function usePerson(familyId: Id, personId: Id) {
  return useQuery({
    queryKey: queryKeys.persons.detail(familyId, personId),
    queryFn: () => personsApi.getById(familyId, personId),
    enabled: !!familyId && !!personId,
  });
}

export function useCreatePerson(familyId: Id) {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (data: CreatePersonRequestDto) => personsApi.create(familyId, data),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: queryKeys.persons.list(familyId) });
      qc.invalidateQueries({ queryKey: queryKeys.families.members(familyId) });
    },
    onError: (error) => {
      toast.error(getErrorMessage(error, 'Greška pri dodavanju člana.'));
    },
  });
}

export function useUpdatePerson(familyId: Id, personId: Id) {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (data: UpdatePersonRequestDto) => personsApi.update(familyId, personId, data),
    onSuccess: (updated) => {
      qc.setQueryData(queryKeys.persons.detail(familyId, personId), updated);
      qc.invalidateQueries({ queryKey: queryKeys.persons.list(familyId) });
    },
    onError: (error) => {
      toast.error(getErrorMessage(error, 'Greška pri ažuriranju člana.'));
    },
  });
}
