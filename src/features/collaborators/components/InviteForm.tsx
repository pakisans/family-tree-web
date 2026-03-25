'use client';

import { useForm, Controller } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { useTranslations } from 'next-intl';
import { useInviteCollaborator } from '../hooks/useCollaborators';
import { Input } from '@/components/ui/Input';
import { Select } from '@/components/ui/Select';
import { Button } from '@/components/ui/Button';
import { FamilyAccessRole } from '@/types/base.types';
import type { Id } from '@/types/base.types';

interface InviteFormProps {
  familyId: Id;
}

type FormValues = {
  email: string;
  role: FamilyAccessRole;
};

export function InviteForm({ familyId }: InviteFormProps) {
  const invite = useInviteCollaborator(familyId);
  const t = useTranslations('collabs');
  const tErrors = useTranslations('errors');
  const tAuth = useTranslations('auth');

  const schema = z.object({
    email: z.string().email(tErrors('invalidEmail')),
    role: z.preprocess((v) => Number(v), z.nativeEnum(FamilyAccessRole).refine(
      (r) => r === FamilyAccessRole.Editor || r === FamilyAccessRole.ReadOnly,
      t('invalidRole')
    )),
  });

  const roleOptions = [
    { value: String(FamilyAccessRole.Editor), label: t('editorRole') },
    { value: String(FamilyAccessRole.ReadOnly), label: t('readonlyRole') },
  ];

  const {
    register,
    control,
    handleSubmit,
    reset,
    setError,
    formState: { errors },
  } = useForm<FormValues>({
    resolver: zodResolver(schema),
    defaultValues: { role: FamilyAccessRole.ReadOnly },
  });

  async function onSubmit(data: FormValues) {
    try {
      await invite.mutateAsync({ email: data.email, accessRole: data.role });
      reset();
    } catch {
      setError('root', { message: t('sendError') });
    }
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="sm:col-span-2">
          <Input
            label={tAuth('email')}
            type="email"
            placeholder="korisnik@primer.rs"
            error={errors.email?.message}
            {...register('email')}
          />
        </div>
        <Controller
          control={control}
          name="role"
          render={({ field }) => (
            <Select
              label={t('roleLabel')}
              options={roleOptions}
              value={String(field.value)}
              onChange={(v) => field.onChange(Number(v))}
              onBlur={field.onBlur}
              error={errors.role?.message}
            />
          )}
        />
      </div>
      {errors.root && (
        <p className="text-sm text-rose">{errors.root.message}</p>
      )}
      <Button type="submit" loading={invite.isPending}>
        {t('sendButton')}
      </Button>
    </form>
  );
}
