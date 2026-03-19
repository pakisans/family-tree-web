'use client';

import { useForm, Controller } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { useInviteCollaborator } from '../hooks/useCollaborators';
import { Input } from '@/components/ui/Input';
import { Select } from '@/components/ui/Select';
import { Button } from '@/components/ui/Button';
import { FamilyAccessRole } from '@/types/base.types';
import type { Id } from '@/types/base.types';

const schema = z.object({
  email: z.string().email('Neispravan email'),
  role: z.preprocess((v) => Number(v), z.nativeEnum(FamilyAccessRole).refine(
    (r) => r === FamilyAccessRole.Editor || r === FamilyAccessRole.ReadOnly,
    'Neispravna uloga'
  )),
});

type FormValues = z.infer<typeof schema>;

interface InviteFormProps {
  familyId: Id;
}

const roleOptions = [
  { value: String(FamilyAccessRole.Editor), label: 'Urednik (može menjati)' },
  { value: String(FamilyAccessRole.ReadOnly), label: 'Čitalac (samo pregled)' },
];

export function InviteForm({ familyId }: InviteFormProps) {
  const invite = useInviteCollaborator(familyId);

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
      await invite.mutateAsync({ email: data.email, role: data.role });
      reset();
    } catch {
      setError('root', { message: 'Greška pri slanju pozivnice.' });
    }
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="sm:col-span-2">
          <Input
            label="Email adresa"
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
              label="Uloga"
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
        Pošalji pozivnicu
      </Button>
    </form>
  );
}
