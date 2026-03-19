'use client';

import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import Link from 'next/link';
import {
  registerSchema,
  type RegisterFormValues,
} from '../schemas/register.schema';
import { useRegister } from '../hooks/useRegister';
import { Input } from '@/components/ui/Input';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { getErrorMessage } from '@/lib/errors/messages';

export function RegisterForm() {
  const { mutate: register_, isPending, error } = useRegister();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<RegisterFormValues>({
    resolver: zodResolver(registerSchema),
  });

  const onSubmit = ({ confirmPassword: _, ...data }: RegisterFormValues) =>
    register_(data);

  const serverError = error ? getErrorMessage(error, 'Greška pri registraciji.') : null;

  return (
    <Card className="w-full max-w-md" padding="lg">
      <div className="flex items-center gap-2.5 mb-8">
        <div className="w-9 h-9 rounded-full bg-primary flex items-center justify-center shrink-0">
          <svg viewBox="0 0 24 24" fill="none" className="w-5 h-5">
            <circle cx="12" cy="7" r="4.5" fill="white" fillOpacity="0.95" />
            <path
              d="M12 11.5 L12 20"
              stroke="white"
              strokeWidth="2"
              strokeLinecap="round"
            />
            <path
              d="M9 20 L15 20"
              stroke="white"
              strokeWidth="2"
              strokeLinecap="round"
            />
          </svg>
        </div>
        <div>
          <p className="font-display font-bold text-lg text-primary leading-none">
            Rodoslov
          </p>
          <p className="text-[10px] text-muted tracking-widest uppercase">
            Porodično Stablo
          </p>
        </div>
      </div>

      <h1 className="font-display text-2xl font-bold text-foreground mb-1">
        Kreirajte nalog
      </h1>
      <p className="text-sm text-muted mb-6">
        Počnite sa čuvanjem vaše porodične istorije
      </p>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4" noValidate>
        <div className="grid grid-cols-2 gap-3">
          <Input
            label="Ime"
            placeholder="Marko"
            error={errors.firstName?.message}
            {...register('firstName')}
          />
          <Input
            label="Prezime"
            placeholder="Petrović"
            error={errors.lastName?.message}
            {...register('lastName')}
          />
        </div>
        <Input
          label="Email adresa"
          type="email"
          autoComplete="email"
          placeholder="ime@primer.com"
          error={errors.email?.message}
          {...register('email')}
        />
        <Input
          label="Lozinka"
          type="password"
          autoComplete="new-password"
          placeholder="Min. 8 karaktera"
          error={errors.password?.message}
          hint="Minimum 8 karaktera, jedno veliko slovo i jedan broj"
          {...register('password')}
        />
        <Input
          label="Potvrdite lozinku"
          type="password"
          autoComplete="new-password"
          placeholder="••••••••"
          error={errors.confirmPassword?.message}
          {...register('confirmPassword')}
        />

        <Button type="submit" className="w-full" loading={isPending}>
          Registruj se besplatno
        </Button>
      </form>

      <p className="mt-5 text-center text-sm text-muted">
        Već imate nalog?{' '}
        <Link
          href="/app/login"
          className="font-semibold text-primary hover:underline"
        >
          Prijavite se
        </Link>
      </p>

      {serverError && (
        <div className="mt-4 px-4 py-3 bg-rose/8 border border-rose/20 rounded-xl text-sm text-rose">
          {serverError}
        </div>
      )}
    </Card>
  );
}
