'use client';

import { useForm, Controller } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { useTranslations } from 'next-intl';
import { useCreateRelationship } from '../hooks/useRelationships';
import { Select } from '@/components/ui/Select';
import { Button } from '@/components/ui/Button';
import { RelationshipType } from '@/types/base.types';
import type { PersonSummaryDto } from '@/types/person.types';

interface RelationshipFormProps {
  familyId: string;
  persons: PersonSummaryDto[];
  onSuccess: () => void;
}

type FormValues = {
  fromPersonId: string;
  toPersonId: string;
  relationshipType: RelationshipType;
};

export function RelationshipForm({
  familyId,
  persons,
  onSuccess,
}: RelationshipFormProps) {
  const createRelationship = useCreateRelationship(Number(familyId));
  const t = useTranslations('rels');
  const tCommon = useTranslations('common');

  const schema = z.object({
    fromPersonId: z.string().min(1, t('required')),
    toPersonId: z.string().min(1, t('required')),
    relationshipType: z.preprocess((v) => Number(v), z.nativeEnum(RelationshipType).refine(
      (type) => type !== RelationshipType.Unknown,
      t('selectType')
    )),
  });

  const typeOptions = [
    { value: String(RelationshipType.Parent), label: t('typeParent') },
    { value: String(RelationshipType.Child), label: t('typeChild') },
    { value: String(RelationshipType.Sibling), label: t('typeSibling') },
    { value: String(RelationshipType.AdoptiveParent), label: t('typeAdoptive') },
    { value: String(RelationshipType.Guardian), label: t('typeGuardian') },
  ];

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
      fromPersonId: Number(data.fromPersonId),
      toPersonId: Number(data.toPersonId),
      relationshipType: data.relationshipType,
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
      <h3 className="font-display font-bold text-foreground">
        {t('formTitle')}
      </h3>
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <Controller
          control={control}
          name="fromPersonId"
          render={({ field }) => (
            <Select
              label={t('person1')}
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
          name="relationshipType"
          render={({ field }) => (
            <Select
              label={t('typeLabel')}
              options={typeOptions}
              value={String(field.value ?? '')}
              onChange={(v) => field.onChange(Number(v))}
              onBlur={field.onBlur}
              error={errors.relationshipType?.message}
            />
          )}
        />
        <Controller
          control={control}
          name="toPersonId"
          render={({ field }) => (
            <Select
              label={t('person2')}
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
          {tCommon('save')}
        </Button>
        <Button type="button" variant="ghost" onClick={onSuccess}>
          {tCommon('cancel')}
        </Button>
      </div>
    </form>
  );
}
