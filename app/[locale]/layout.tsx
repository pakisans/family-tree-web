/**
 * Locale layout — wraps all public (/[locale]/*) pages.
 *
 * Responsibilities:
 * - Validates the locale parameter
 * - Loads messages for the requested locale
 * - Provides NextIntlClientProvider to all child components
 * - Wraps content with shared Header + Footer (PublicLayout)
 *
 * Note: <html> and <body> tags live in app/layout.tsx (root layout).
 */

import { NextIntlClientProvider, hasLocale } from 'next-intl';
import { getMessages } from 'next-intl/server';
import { notFound } from 'next/navigation';
import { routing } from '@/i18n/routing';
import { PublicLayout } from '@/components/layout/PublicLayout';
import type { ReactNode } from 'react';

interface LocaleLayoutProps {
  children: ReactNode;
  params: Promise<{ locale: string }>;
}

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export default async function LocaleLayout({ children, params }: LocaleLayoutProps) {
  const { locale } = await params;

  if (!hasLocale(routing.locales, locale)) {
    notFound();
  }

  const messages = await getMessages({ locale });

  return (
    <NextIntlClientProvider locale={locale} messages={messages}>
      <PublicLayout>{children}</PublicLayout>
    </NextIntlClientProvider>
  );
}
