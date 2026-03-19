'use client';

import { useForm, Controller } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { useCreateRelationship } from '../hooks/useRelationships';
import { Select } from '@/components/ui/Select';
import { Button } from '@/components/ui/Button';
import { RelationshipType, RELATIONSHIP_TYPE_LABELS } from '@/types/base.types';
import type { PersonSummaryDto } from '@/types/person.types';

const schema = z.object({
  fromPersonId: z.string().min(1, 'Obavezno'),
  toPersonId: z.string().min(1, 'Obavezno'),
  type: z.preprocess((v) => Number(v), z.nativeEnum(RelationshipType)),
});

type FormValues = z.infer<typeof schema>;

interface RelationshipFormProps {
  familyId: string;
  persons: PersonSummaryDto[];
  onSuccess: () => void;
}

export function RelationshipForm({
  familyId,
  persons,
  onSuccess,
}: RelationshipFormProps) {
  const createRelationship = useCreateRelationship(Number(familyId));

  const {
    control,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<FormValues>({
    resolver: zodResolver(schema),
  });

  async function onSubmit(data: FormValues) {
    await createRelationship.mutateAsync({
      familyId: Number(familyId),
      fromPersonId: Number(data.fromPersonId),
      toPersonId: Number(data.toPersonId),
      relationshipType: data.type,
    });
    reset();
    onSuccess();
  }

  const personOptions = persons.map((p) => ({
    value: String(p.id),
    label: `${p.firstName} ${p.lastName ?? ''}`,
  }));

  const typeOptions = (
    Object.entries(RELATIONSHIP_TYPE_LABELS) as [string, string][]
  ).map(([value, label]) => ({
    value,
    label,
  }));

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
      <h3 className="font-display font-bold text-foreground">
        Nova srodstvena veza
      </h3>
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <Controller
          control={control}
          name="fromPersonId"
          render={({ field }) => (
            <Select
              label="Osoba 1"
              options={personOptions}
              value={field.value}
              onChange={field.onChange}
              onBlur={field.onBlur}
              error={errors.fromPersonId?.message}
            />
          )}
        />
        <Controller
          control={control}
          name="type"
          render={({ field }) => (
            <Select
              label="Tip veze"
              options={typeOptions}
              value={String(field.value ?? '')}
              onChange={(v) => field.onChange(Number(v))}
              onBlur={field.onBlur}
              error={errors.type?.message}
            />
          )}
        />
        <Controller
          control={control}
          name="toPersonId"
          render={({ field }) => (
            <Select
              label="Osoba 2"
              options={personOptions}
              value={field.value}
              onChange={field.onChange}
              onBlur={field.onBlur}
              error={errors.toPersonId?.message}
            />
          )}
        />
      </div>
      <div className="flex gap-3">
        <Button type="submit" loading={createRelationship.isPending}>
          Sačuvaj
        </Button>
        <Button type="button" variant="ghost" onClick={onSuccess}>
          Otkaži
        </Button>
      </div>
    </form>
  );
}
