'use client';

import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { useEffect } from 'react';
import { updateFamilySchema, type UpdateFamilyFormValues } from '../schemas/family.schema';
import { useUpdateFamily } from '../hooks/useFamilies';
import { Input } from '@/components/ui/Input';
import { Button } from '@/components/ui/Button';
import type { FamilyDto } from '@/types/family.types';

interface FamilySettingsFormProps {
  family: FamilyDto;
}

export function FamilySettingsForm({ family }: FamilySettingsFormProps) {
  const { mutate, isPending, isSuccess, error } = useUpdateFamily(family.id);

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

  const serverError = error ? (error as { message?: string }).message : null;

  return (
    <form onSubmit={handleSubmit((data) => mutate(data))} className="space-y-6 max-w-lg" noValidate>
      {serverError && (
        <div className="px-4 py-3 bg-rose/8 border border-rose/20 rounded-xl text-sm text-rose">
          {serverError}
        </div>
      )}
      {isSuccess && (
        <div className="px-4 py-3 bg-emerald-500/8 border border-emerald-500/20 rounded-xl text-sm text-emerald-700">
          Podešavanja su sačuvana.
        </div>
      )}

      <Input label="Naziv porodice" error={errors.name?.message} {...register('name')} />

      <Input
        label="Slug (URL identifikator)"
        hint="Može sadržati samo mala slova, brojeve i crtice (npr. moja-porodica)"
        error={errors.slug?.message}
        {...register('slug')}
      />

      <div className="flex flex-col gap-1.5">
        <label className="text-sm font-medium text-foreground">Opis</label>
        <textarea
          className="w-full px-4 py-2.5 text-sm bg-card border border-border rounded-xl outline-none focus:border-primary transition-colors resize-none"
          rows={3}
          {...register('description')}
        />
      </div>

      <Input label="Mesto porekla" {...register('originPlace')} />

      {/* Visibility */}
      <div className="space-y-3">
        <p className="text-sm font-semibold text-foreground">Vidljivost</p>

        <div className="flex items-center justify-between p-4 bg-background rounded-xl border border-border">
          <div>
            <p className="text-sm font-medium text-foreground">Javna porodica</p>
            <p className="text-xs text-muted mt-0.5">Vidljiva bez prijave na sajtu</p>
          </div>
          <button
            type="button"
            role="switch"
            aria-checked={isPublic}
            onClick={() => setValue('isPublic', !isPublic, { shouldDirty: true })}
            className={`relative inline-flex w-11 h-6 rounded-full transition-colors ${isPublic ? 'bg-primary' : 'bg-border'}`}
          >
            <span className={`inline-block w-5 h-5 bg-white rounded-full shadow-sm transition-transform mt-0.5 ${isPublic ? 'translate-x-5.5' : 'translate-x-0.5'}`} />
          </button>
        </div>

        {isPublic && (
          <div className="flex items-center justify-between p-4 bg-background rounded-xl border border-border">
            <div>
              <p className="text-sm font-medium text-foreground">Dozvoli javno stablo</p>
              <p className="text-xs text-muted mt-0.5">Posetioci mogu videti interaktivno stablo</p>
            </div>
            <button
              type="button"
              role="switch"
              aria-checked={allowPublicTree}
              onClick={() => setValue('allowPublicTree', !allowPublicTree, { shouldDirty: true })}
              className={`relative inline-flex w-11 h-6 rounded-full transition-colors ${allowPublicTree ? 'bg-primary' : 'bg-border'}`}
            >
              <span className={`inline-block w-5 h-5 bg-white rounded-full shadow-sm transition-transform mt-0.5 ${allowPublicTree ? 'translate-x-5.5' : 'translate-x-0.5'}`} />
            </button>
          </div>
        )}
      </div>

      {/* SEO */}
      <div className="space-y-4 pt-2 border-t border-border">
        <p className="text-sm font-semibold text-foreground pt-2">SEO podešavanja</p>
        <Input label="SEO naslov" hint="Max 70 karaktera" error={errors.seoTitle?.message} {...register('seoTitle')} />
        <div className="flex flex-col gap-1.5">
          <label className="text-sm font-medium text-foreground">SEO opis</label>
          <textarea
            className="w-full px-4 py-2.5 text-sm bg-card border border-border rounded-xl outline-none focus:border-primary transition-colors resize-none"
            rows={2}
            placeholder="Max 160 karaktera"
            {...register('seoDescription')}
          />
          {errors.seoDescription && <p className="text-xs text-rose">{errors.seoDescription.message}</p>}
        </div>
      </div>

      <Button type="submit" loading={isPending} disabled={!isDirty}>
        Sačuvaj podešavanja
      </Button>
    </form>
  );
}
