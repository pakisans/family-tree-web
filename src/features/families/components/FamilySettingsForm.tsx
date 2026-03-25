'use client';

import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { useEffect } from 'react';
import { useTranslations } from 'next-intl';
import {
  updateFamilySchema,
  type UpdateFamilyFormValues,
} from '../schemas/family.schema';
import { useUpdateFamily } from '../hooks/useFamilies';
import { Input } from '@/components/ui/Input';
import { Button } from '@/components/ui/Button';
import { getErrorMessage } from '@/lib/errors/messages';
import type { FamilyDto } from '@/types/family.types';

interface FamilySettingsFormProps {
  family: FamilyDto;
}

export function FamilySettingsForm({ family }: FamilySettingsFormProps) {
  const { mutate, isPending, isSuccess, error } = useUpdateFamily(family.id);
  const t = useTranslations('familyForm');

  const {
    register,
    handleSubmit,
    watch,
    setValue,
    reset,
    formState: { errors, isDirty },
  } = useForm<UpdateFamilyFormValues>({
    resolver: zodResolver(updateFamilySchema),
    defaultValues: {
      name: family.name,
      slug: family.slug,
      description: family.description ?? '',
      originPlace: family.originPlace ?? '',
      isPublic: family.isPublic,
      allowPublicTree: family.allowPublicTree,
      seoTitle: family.seoTitle ?? '',
      seoDescription: family.seoDescription ?? '',
    },
  });

  useEffect(() => {
    reset({
      name: family.name,
      slug: family.slug,
      description: family.description ?? '',
      originPlace: family.originPlace ?? '',
      isPublic: family.isPublic,
      allowPublicTree: family.allowPublicTree,
      seoTitle: family.seoTitle ?? '',
      seoDescription: family.seoDescription ?? '',
    });
  }, [family, reset]);

  const isPublic = watch('isPublic');
  const allowPublicTree = watch('allowPublicTree');

  const serverError = error ? getErrorMessage(error) : null;

  function handleSave(data: UpdateFamilyFormValues) {
    mutate({
      ...data,
      description: data.description || null,
      originPlace: data.originPlace || null,
      seoTitle: data.seoTitle || null,
      seoDescription: data.seoDescription || null,
    });
  }

  void isSuccess;

  return (
    <form
      onSubmit={handleSubmit(handleSave)}
      className="space-y-6 max-w-lg"
      noValidate
    >
      <Input
        label={t('nameLabel')}
        error={errors.name?.message}
        {...register('name')}
      />

      <Input
        label={t('slugLabel')}
        hint={t('slugHintSettings')}
        error={errors.slug?.message}
        {...register('slug')}
      />

      <div className="flex flex-col gap-1.5">
        <label className="text-sm font-medium text-foreground">
          {t('descLabel')}
        </label>
        <textarea
          className="w-full px-4 py-2.5 text-sm bg-card border border-border rounded-xl outline-none focus:border-primary transition-colors resize-none"
          rows={3}
          {...register('description')}
        />
      </div>

      <Input label={t('originLabel')} {...register('originPlace')} />

      <div className="space-y-3">
        <p className="text-sm font-semibold text-foreground">
          {t('visibilityTitle')}
        </p>

        <div className="flex items-center justify-between p-4 bg-background rounded-xl border border-border">
          <div>
            <p className="text-sm font-medium text-foreground">
              {t('publicLabel')}
            </p>
            <p className="text-xs text-muted mt-0.5">
              {t('publicDescSettings')}
            </p>
          </div>
          <button
            type="button"
            role="switch"
            aria-checked={isPublic}
            onClick={() =>
              setValue('isPublic', !isPublic, { shouldDirty: true })
            }
            className={`relative inline-flex w-11 h-6 rounded-full transition-colors ${isPublic ? 'bg-primary' : 'bg-border'}`}
          >
            <span
              className={`inline-block w-5 h-5 bg-white rounded-full shadow-sm transition-transform mt-0.5 ${isPublic ? 'translate-x-5.5' : 'translate-x-0.5'}`}
            />
          </button>
        </div>

        {isPublic && (
          <div className="flex items-center justify-between p-4 bg-background rounded-xl border border-border">
            <div>
              <p className="text-sm font-medium text-foreground">
                {t('publicTreeLabel')}
              </p>
              <p className="text-xs text-muted mt-0.5">{t('publicTreeDesc')}</p>
            </div>
            <button
              type="button"
              role="switch"
              aria-checked={allowPublicTree}
              onClick={() =>
                setValue('allowPublicTree', !allowPublicTree, {
                  shouldDirty: true,
                })
              }
              className={`relative inline-flex w-11 h-6 rounded-full transition-colors ${allowPublicTree ? 'bg-primary' : 'bg-border'}`}
            >
              <span
                className={`inline-block w-5 h-5 bg-white rounded-full shadow-sm transition-transform mt-0.5 ${allowPublicTree ? 'translate-x-5.5' : 'translate-x-0.5'}`}
              />
            </button>
          </div>
        )}
      </div>

      <div className="space-y-4 pt-2 border-t border-border">
        <p className="text-sm font-semibold text-foreground pt-2">
          {t('seoTitle')}
        </p>
        <Input
          label={t('seoNameLabel')}
          hint={t('seoNameHint')}
          error={errors.seoTitle?.message}
          {...register('seoTitle')}
        />
        <div className="flex flex-col gap-1.5">
          <label className="text-sm font-medium text-foreground">
            {t('seoDescLabel')}
          </label>
          <textarea
            className="w-full px-4 py-2.5 text-sm bg-card border border-border rounded-xl outline-none focus:border-primary transition-colors resize-none"
            rows={2}
            placeholder={t('seoDescPlaceholder')}
            {...register('seoDescription')}
          />
          {errors.seoDescription && (
            <p className="text-xs text-rose">{errors.seoDescription.message}</p>
          )}
        </div>
      </div>

      {serverError && <p className="text-sm text-rose">{serverError}</p>}

      <Button type="submit" loading={isPending} disabled={!isDirty}>
        {t('saveSettings')}
      </Button>
    </form>
  );
}
