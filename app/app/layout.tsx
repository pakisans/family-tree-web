import { cookies } from 'next/headers';
import { NextIntlClientProvider } from 'next-intl';
import { AppAuthGuard } from './AppAuthGuard';

export default async function AppLayout({ children }: { children: React.ReactNode }) {
  const cookieStore = await cookies();
  const locale = cookieStore.get('NEXT_LOCALE')?.value === 'en' ? 'en' : 'sr';
  const messages =
    locale === 'en'
      ? (await import('../../messages/en.json')).default
      : (await import('../../messages/sr.json')).default;

  return (
    <NextIntlClientProvider locale={locale} messages={messages}>
      <AppAuthGuard>{children}</AppAuthGuard>
    </NextIntlClientProvider>
  );
}
