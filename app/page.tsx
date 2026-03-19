/**
 * Root page — redirects to the default locale (/sr).
 * All real content lives under /[locale]/ routes.
 */

import { redirect } from 'next/navigation';

export default function RootPage() {
  // With localePrefix: 'as-needed', the default locale (sr) has no prefix.
  // next-intl middleware handles / → app/[sr]/page.tsx. This is a safety fallback only.
  redirect('/porodice');
}
