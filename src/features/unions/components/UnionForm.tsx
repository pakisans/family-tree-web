'use client';

import { useForm, Controller } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { useTranslations } from 'next-intl';
import { useCreateUnion } from '../hooks/useUnions';
import { Select } from '@/components/ui/Select';
import { DatePicker } from '@/components/ui/DatePicker';
import { Button } from '@/components/ui/Button';
import type { PersonSummaryDto } from '@/types/person.types';

interface UnionFormProps {
  familyId: string;
  persons: PersonSummaryDto[];
  onSuccess: () => void;
}

type FormValues = {
  person1Id: string;
  person2Id: string;
  startDate?: string;
  endDate?: string;
};

export function UnionForm({ familyId, persons, onSuccess }: UnionFormProps) {
  const createUnion = useCreateUnion(Number(familyId));
  const t = useTranslations('unions');
  const tCommon = useTranslations('common');

  const schema = z.object({
    person1Id: z.string().min(1, t('required')),
    person2Id: z.string().min(1, t('required')),
    startDate: z.string().optional(),
    endDate: z.string().optional(),
  });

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
      person1Id: Number(data.person1Id),
      person2Id: Number(data.person2Id),
      // Send null (not empty string "") for empty date fields — backend requires this
      startDate: data.startDate || null,
      endDate: data.endDate || null,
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
      <h3 className="font-display font-bold text-foreground">{t('formTitle')}</h3>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <Controller
          control={control}
          name="person1Id"
          render={({ field }) => (
            <Select
              label={t('partner1')}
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
              label={t('partner2')}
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
              label={t('weddingDate')}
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
              label={t('divorceDate')}
              value={field.value ?? ''}
              onChange={field.onChange}
              onBlur={field.onBlur}
            />
          )}
        />
      </div>
      <div className="flex gap-3">
        <Button type="submit" loading={createUnion.isPending}>{tCommon('save')}</Button>
        <Button type="button" variant="ghost" onClick={onSuccess}>{tCommon('cancel')}</Button>
      </div>
    </form>
  );
}
