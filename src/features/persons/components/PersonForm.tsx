'use client';

import { useRouter } from 'next/navigation';
import { useForm, Controller } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { personSchema, type PersonFormValues } from '../schemas/person.schema';
import { useCreatePerson, useUpdatePerson } from '../hooks/usePersons';
import { Input } from '@/components/ui/Input';
import { Select } from '@/components/ui/Select';
import { DatePicker } from '@/components/ui/DatePicker';
import { Button } from '@/components/ui/Button';
import { APP_ROUTES } from '@/constants/routes';
import { Gender } from '@/types/base.types';
import type { Id } from '@/types/base.types';
import type { PersonDto } from '@/types/person.types';

const genderOptions = [
  { value: String(Gender.Unknown), label: 'Nepoznato' },
  { value: String(Gender.Male), label: 'Muški' },
  { value: String(Gender.Female), label: 'Ženski' },
];

interface PersonFormProps {
  familyId: Id;
  /** When provided, renders as edit form */
  person?: PersonDto;
}

export function PersonForm({ familyId, person }: PersonFormProps) {
  const router = useRouter();
  const isEdit = !!person;

  const createPerson = useCreatePerson(familyId);
  const updatePerson = useUpdatePerson(familyId, person?.id ?? 0);

  const {
    register,
    control,
    handleSubmit,
    setError,
    formState: { errors },
  } = useForm<PersonFormValues>({
    resolver: zodResolver(personSchema),
    defaultValues: person
      ? {
          firstName: person.firstName,
          lastName: person.lastName ?? undefined,
          gender: person.gender,
          birthDate: person.birthDate ? person.birthDate.slice(0, 10) : undefined,
          deathDate: person.deathDate ? person.deathDate.slice(0, 10) : undefined,
          birthPlace: person.birthPlace ?? undefined,
          deathPlace: person.deathPlace ?? undefined,
          biography: person.biography ?? undefined,
          isPublic: person.isPublic,
        }
      : { gender: Gender.Unknown, isPublic: true },
  });

  async function onSubmit(data: PersonFormValues) {
    try {
      if (isEdit) {
        await updatePerson.mutateAsync(data);
        router.push(APP_ROUTES.familyMember(String(familyId), String(person!.id)));
      } else {
        const created = await createPerson.mutateAsync({ ...data, familyId });
        router.push(APP_ROUTES.familyMember(String(familyId), String(created.id)));
      }
    } catch {
      setError('root', { message: 'Došlo je do greške. Pokušajte ponovo.' });
    }
  }

  const isPending = createPerson.isPending || updatePerson.isPending;

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
      {/* Basic info */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <Input
          label="Ime"
          error={errors.firstName?.message}
          {...register('firstName')}
        />
        <Input
          label="Prezime"
          error={errors.lastName?.message}
          {...register('lastName')}
        />
      </div>

      <Controller
        control={control}
        name="gender"
        render={({ field }) => (
          <Select
            label="Pol"
            options={genderOptions}
            value={String(field.value)}
            onChange={(v) => field.onChange(Number(v))}
            onBlur={field.onBlur}
            error={errors.gender?.message}
          />
        )}
      />

      {/* Dates & places */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <Controller
          control={control}
          name="birthDate"
          render={({ field }) => (
            <DatePicker
              label="Datum rođenja"
              value={field.value ?? ''}
              onChange={field.onChange}
              onBlur={field.onBlur}
              error={errors.birthDate?.message}
            />
          )}
        />
        <Input
          label="Mesto rođenja"
          error={errors.birthPlace?.message}
          {...register('birthPlace')}
        />
        <Controller
          control={control}
          name="deathDate"
          render={({ field }) => (
            <DatePicker
              label="Datum smrti"
              value={field.value ?? ''}
              onChange={field.onChange}
              onBlur={field.onBlur}
              error={errors.deathDate?.message}
            />
          )}
        />
        <Input
          label="Mesto smrti"
          error={errors.deathPlace?.message}
          {...register('deathPlace')}
        />
      </div>

      {/* Biography */}
      <div>
        <label className="block text-sm font-medium text-foreground mb-1.5">Biografija</label>
        <textarea
          {...register('biography')}
          rows={5}
          className="w-full px-4 py-2.5 rounded-xl border border-border bg-background text-foreground text-sm placeholder:text-muted focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary transition resize-none"
          placeholder="Kratka biografija..."
        />
      </div>

      {/* Visibility toggle */}
      <label className="flex items-center gap-3 cursor-pointer">
        <input type="checkbox" {...register('isPublic')} className="w-4 h-4 accent-primary rounded" />
        <span className="text-sm text-foreground">Javno vidljivo u porodičnom stablu</span>
      </label>

      {errors.root && (
        <p className="text-sm text-rose">{errors.root.message}</p>
      )}

      <div className="flex gap-3">
        <Button type="submit" loading={isPending}>
          {isEdit ? 'Sačuvaj izmene' : 'Dodaj člana'}
        </Button>
        <Button
          type="button"
          variant="ghost"
          onClick={() => router.back()}
        >
          Otkaži
        </Button>
      </div>
    </form>
  );
}
