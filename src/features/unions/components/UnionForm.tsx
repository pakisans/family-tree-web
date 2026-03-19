'use client';

import { useForm, Controller } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { useCreateUnion } from '../hooks/useUnions';
import { Select } from '@/components/ui/Select';
import { DatePicker } from '@/components/ui/DatePicker';
import { Button } from '@/components/ui/Button';
import type { PersonSummaryDto } from '@/types/person.types';

const schema = z.object({
  person1Id: z.string().min(1, 'Obavezno'),
  person2Id: z.string().min(1, 'Obavezno'),
  startDate: z.string().optional(),
  endDate: z.string().optional(),
});

type FormValues = z.infer<typeof schema>;

interface UnionFormProps {
  familyId: string;
  persons: PersonSummaryDto[];
  onSuccess: () => void;
}

export function UnionForm({ familyId, persons, onSuccess }: UnionFormProps) {
  const createUnion = useCreateUnion(Number(familyId));

  const {
    control,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<FormValues>({
    resolver: zodResolver(schema),
  });

  async function onSubmit(data: FormValues) {
    await createUnion.mutateAsync({
      familyId: Number(familyId),
      person1Id: Number(data.person1Id),
      person2Id: Number(data.person2Id),
      startDate: data.startDate,
      endDate: data.endDate,
      isActive: true,
    });
    reset();
    onSuccess();
  }

  const personOptions = persons.map((p) => ({
    value: String(p.id),
    label: `${p.firstName} ${p.lastName ?? ''}`,
  }));

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
      <h3 className="font-display font-bold text-foreground">Novo partnerstvo</h3>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <Controller
          control={control}
          name="person1Id"
          render={({ field }) => (
            <Select
              label="Partner 1"
              options={personOptions}
              value={field.value}
              onChange={field.onChange}
              onBlur={field.onBlur}
              error={errors.person1Id?.message}
            />
          )}
        />
        <Controller
          control={control}
          name="person2Id"
          render={({ field }) => (
            <Select
              label="Partner 2"
              options={personOptions}
              value={field.value}
              onChange={field.onChange}
              onBlur={field.onBlur}
              error={errors.person2Id?.message}
            />
          )}
        />
        <Controller
          control={control}
          name="startDate"
          render={({ field }) => (
            <DatePicker
              label="Datum venčanja (opciono)"
              value={field.value ?? ''}
              onChange={field.onChange}
              onBlur={field.onBlur}
            />
          )}
        />
        <Controller
          control={control}
          name="endDate"
          render={({ field }) => (
            <DatePicker
              label="Datum razvoda (opciono)"
              value={field.value ?? ''}
              onChange={field.onChange}
              onBlur={field.onBlur}
            />
          )}
        />
      </div>
      <div className="flex gap-3">
        <Button type="submit" loading={createUnion.isPending}>Sačuvaj</Button>
        <Button type="button" variant="ghost" onClick={onSuccess}>Otkaži</Button>
      </div>
    </form>
  );
}
