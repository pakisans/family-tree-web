'use client';

import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { useEffect, useRef } from 'react';
import { useTranslations } from 'next-intl';
import {
  createFamilySchema,
  type CreateFamilyFormValues,
} from '../schemas/family.schema';
import { useCreateFamily } from '../hooks/useFamilies';
import { Input } from '@/components/ui/Input';
import { Button } from '@/components/ui/Button';
import { getErrorMessage } from '@/lib/errors/messages';
import { useRouter } from 'next/navigation';

function toSlug(value: string): string {
  return value
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9\s-]/g, '')
    .trim()
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-');
}

export function FamilyForm() {
  const { mutate, isPending, error } = useCreateFamily();
  const router = useRouter();
  const slugManuallyEdited = useRef(false);
  const t = useTranslations('familyForm');
  const tCommon = useTranslations('common');

  const {
    register,
    handleSubmit,
    watch,
    setValue,
    formState: { errors },
  } = useForm<CreateFamilyFormValues>({
    resolver: zodResolver(createFamilySchema),
    defaultValues: { isPublic: false },
  });

  const name = watch('name');
  const isPublic = watch('isPublic');

  useEffect(() => {
    if (!slugManuallyEdited.current && name !== undefined) {
      setValue('slug', toSlug(name), { shouldValidate: false });
    }
  }, [name, setValue]);

  const onSubmit = (data: CreateFamilyFormValues) => {
    mutate(data, {
      onSuccess: (family) => router.push(`/app/families/${family.id}`),
    });
  };

  const serverError = error ? getErrorMessage(error) : null;

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="space-y-5 max-w-lg"
      noValidate
    >
      <div
        className={`px-4 py-3 rounded-xl text-sm ${
          serverError
            ? 'bg-rose/8 border border-rose/20 text-rose'
            : 'invisible min-h-[44px]'
        }`}
        aria-live="polite"
      >
        {serverError}
      </div>

      <Input
        label={t('nameLabel')}
        placeholder={t('namePlaceholder')}
        error={errors.name?.message}
        {...register('name')}
      />

      <Input
        label={t('slugLabel')}
        placeholder={t('slugPlaceholder')}
        hint={t('slugHint')}
        error={errors.slug?.message}
        {...register('slug', {
          onChange: () => {
            slugManuallyEdited.current = true;
          },
        })}
      />

      <div className="flex flex-col gap-1.5">
        <label className="text-sm font-medium text-foreground">
          {t('descLabel')}
        </label>
        <textarea
          className="w-full px-4 py-2.5 text-sm bg-card border border-border rounded-xl outline-none focus:border-primary transition-colors resize-none placeholder:text-muted/60"
          rows={3}
          placeholder={t('descPlaceholder')}
          {...register('description')}
        />
        {errors.description && (
          <p className="text-xs text-rose">{errors.description.message}</p>
        )}
      </div>

      <Input
        label={t('originLabel')}
        placeholder={t('originPlaceholder')}
        error={errors.originPlace?.message}
        {...register('originPlace')}
      />

      <div className="flex items-center justify-between p-4 bg-background rounded-xl border border-border">
        <div>
          <p className="text-sm font-medium text-foreground">
            {t('publicLabel')}
          </p>
          <p className="text-xs text-muted mt-0.5">{t('publicDesc')}</p>
        </div>
        <button
          type="button"
          role="switch"
          aria-checked={isPublic}
          onClick={() => setValue('isPublic', !isPublic)}
          className={`relative inline-flex w-11 h-6 rounded-full transition-colors ${isPublic ? 'bg-primary' : 'bg-border'}`}
        >
          <span
            className={`inline-block w-5 h-5 bg-white rounded-full shadow-sm transition-transform mt-0.5 ${isPublic ? 'translate-x-5.5' : 'translate-x-0.5'}`}
          />
        </button>
      </div>

      <div className="flex gap-3 pt-2">
        <Button type="submit" loading={isPending}>
          {t('createButton')}
        </Button>
        <Button type="button" variant="ghost" onClick={() => router.back()}>
          {tCommon('cancel')}
        </Button>
      </div>
    </form>
  );
}
