'use client';

import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import Link from 'next/link';
import { useTranslations } from 'next-intl';
import { loginSchema, type LoginFormValues } from '../schemas/login.schema';
import { useLogin } from '../hooks/useLogin';
import { Input } from '@/components/ui/Input';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { getErrorMessage } from '@/lib/errors/messages';

export function LoginForm() {
  const { mutate: login, isPending, error } = useLogin();
  const t = useTranslations('auth');

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginFormValues>({
    resolver: zodResolver(loginSchema),
  });

  const onSubmit = (data: LoginFormValues) => login(data);

  const serverError = error ? getErrorMessage(error) : null;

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
            {t('familyTree')}
          </p>
        </div>
      </div>

      <h1 className="font-display text-2xl font-bold text-foreground mb-1">
        {t('loginTitle')}
      </h1>
      <p className="text-sm text-muted mb-6">{t('loginSubtitle')}</p>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4" noValidate>
        <Input
          label={t('email')}
          type="email"
          autoComplete="email"
          placeholder="ime@primer.com"
          error={errors.email?.message}
          {...register('email')}
        />
        <Input
          label={t('password')}
          type="password"
          autoComplete="current-password"
          placeholder="••••••••"
          error={errors.password?.message}
          {...register('password')}
        />

        <Button type="submit" className="w-full" loading={isPending}>
          {t('loginButton')}
        </Button>
      </form>

      <p className="mt-5 text-center text-sm text-muted">
        {t('noAccount')}{' '}
        <Link
          href="/app/register"
          className="font-semibold text-primary hover:underline"
        >
          {t('registerLink')}
        </Link>
      </p>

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
    </Card>
  );
}
