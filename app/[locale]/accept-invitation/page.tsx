'use client';

import { Suspense, useEffect, useState } from 'react';
import { useSearchParams } from 'next/navigation';
import { useLocale } from 'next-intl';
import NextLink from 'next/link';
import { authApi } from '@/lib/api/auth.api';
import { getErrorMessage } from '@/lib/errors/messages';
import type { NormalizedError } from '@/types/api.types';
import { Spinner } from '@/components/ui/Spinner';
import { AlertCircleIcon, CheckCircleIcon } from '@/components/icons';

type PageState =
  | { kind: 'loading' }
  | { kind: 'success' }
  | { kind: 'no-token' }
  | { kind: 'expired' }
  | { kind: 'not-registered' }
  | { kind: 'already-used' }
  | { kind: 'error'; message: string };

const MESSAGES = {
  sr: {
    loading: 'Prihvatanje pozivnice...',
    successTitle: 'Pozivnica prihvaćena',
    successBody: 'Uspešno ste prihvatili pozivnicu. Prijavite se da biste nastavili.',
    successCta: 'Prijavi se',
    noToken: 'Nevažeći link za pozivnicu.',
    expiredTitle: 'Pozivnica je istekla',
    expiredBody: 'Pozivnica je istekla. Zamolite vlasnika porodice da vam pošalje novu pozivnicu.',
    notRegisteredTitle: 'Nalog nije pronađen',
    notRegisteredBody:
      'Ne postoji nalog sa email adresom na koji je pozivnica poslata. Registrujte se prvo, a zatim ponovo otvorite ovaj link.',
    notRegisteredCta: 'Registrujte se',
    alreadyUsedTitle: 'Pozivnica nije validna',
    alreadyUsedBody: 'Pozivnica nije pronađena ili je već iskorišćena.',
    errorTitle: 'Greška',
  },
  en: {
    loading: 'Accepting invitation...',
    successTitle: 'Invitation accepted',
    successBody: 'You have successfully accepted the invitation. Sign in to continue.',
    successCta: 'Sign in',
    noToken: 'Invalid invitation link.',
    expiredTitle: 'Invitation expired',
    expiredBody:
      'This invitation has expired. Please ask the family owner to send you a new invitation.',
    notRegisteredTitle: 'Account not found',
    notRegisteredBody:
      'No account exists for the email address this invitation was sent to. Please register first, then open this link again.',
    notRegisteredCta: 'Register',
    alreadyUsedTitle: 'Invitation not valid',
    alreadyUsedBody: 'This invitation was not found or has already been used.',
    errorTitle: 'Error',
  },
} as const;

function AcceptInvitationContent() {
  const searchParams = useSearchParams();
  const locale = useLocale();
  const [state, setState] = useState<PageState>({ kind: 'loading' });
  const m = MESSAGES[locale === 'en' ? 'en' : 'sr'];

  useEffect(() => {
    const token = searchParams.get('token');
    if (!token) {
      setState({ kind: 'no-token' });
      return;
    }

    authApi
      .acceptInvitation({ token })
      .then(() => setState({ kind: 'success' }))
      .catch((err: unknown) => {
        const code = (err as Partial<NormalizedError>)?.errorCode;
        if (code === 'AUTH_0005') {
          setState({ kind: 'expired' });
        } else if (code === 'AUTH_0006') {
          sessionStorage.setItem('invitation_token', token);
          setState({ kind: 'not-registered' });
        } else if (code === 'BASE_0001') {
          setState({ kind: 'already-used' });
        } else {
          setState({ kind: 'error', message: getErrorMessage(err, locale) });
        }
      });
  }, [searchParams, locale]);

  if (state.kind === 'loading') {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <Spinner size="lg" />
          <p className="text-muted text-sm mt-4">{m.loading}</p>
        </div>
      </div>
    );
  }

  if (state.kind === 'success') {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center px-4">
        <div className="text-center max-w-sm">
          <div className="w-14 h-14 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4">
            <CheckCircleIcon className="w-6 h-6 text-primary" />
          </div>
          <h1 className="font-display text-xl font-bold text-foreground mb-2">{m.successTitle}</h1>
          <p className="text-muted text-sm leading-relaxed mb-6">{m.successBody}</p>
          <NextLink
            href="/app/login"
            className="inline-block bg-primary text-white text-sm font-medium px-5 py-2.5 rounded-lg hover:bg-primary/90 transition-colors"
          >
            {m.successCta}
          </NextLink>
        </div>
      </div>
    );
  }

  if (state.kind === 'no-token') {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center px-4">
        <div className="text-center max-w-sm">
          <div className="w-14 h-14 rounded-full bg-rose/10 flex items-center justify-center mx-auto mb-4">
            <AlertCircleIcon className="w-6 h-6 text-rose" />
          </div>
          <p className="text-muted text-sm">{m.noToken}</p>
        </div>
      </div>
    );
  }

  if (state.kind === 'expired') {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center px-4">
        <div className="text-center max-w-sm">
          <div className="w-14 h-14 rounded-full bg-rose/10 flex items-center justify-center mx-auto mb-4">
            <AlertCircleIcon className="w-6 h-6 text-rose" />
          </div>
          <h1 className="font-display text-xl font-bold text-foreground mb-2">{m.expiredTitle}</h1>
          <p className="text-muted text-sm leading-relaxed">{m.expiredBody}</p>
        </div>
      </div>
    );
  }

  if (state.kind === 'not-registered') {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center px-4">
        <div className="text-center max-w-sm">
          <div className="w-14 h-14 rounded-full bg-rose/10 flex items-center justify-center mx-auto mb-4">
            <AlertCircleIcon className="w-6 h-6 text-rose" />
          </div>
          <h1 className="font-display text-xl font-bold text-foreground mb-2">
            {m.notRegisteredTitle}
          </h1>
          <p className="text-muted text-sm leading-relaxed mb-6">{m.notRegisteredBody}</p>
          <NextLink
            href="/app/register"
            className="inline-block bg-primary text-white text-sm font-medium px-5 py-2.5 rounded-lg hover:bg-primary/90 transition-colors"
          >
            {m.notRegisteredCta}
          </NextLink>
        </div>
      </div>
    );
  }

  if (state.kind === 'already-used') {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center px-4">
        <div className="text-center max-w-sm">
          <div className="w-14 h-14 rounded-full bg-rose/10 flex items-center justify-center mx-auto mb-4">
            <AlertCircleIcon className="w-6 h-6 text-rose" />
          </div>
          <h1 className="font-display text-xl font-bold text-foreground mb-2">
            {m.alreadyUsedTitle}
          </h1>
          <p className="text-muted text-sm leading-relaxed">{m.alreadyUsedBody}</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background flex items-center justify-center px-4">
      <div className="text-center max-w-sm">
        <div className="w-14 h-14 rounded-full bg-rose/10 flex items-center justify-center mx-auto mb-4">
          <AlertCircleIcon className="w-6 h-6 text-rose" />
        </div>
        <h1 className="font-display text-xl font-bold text-foreground mb-2">{m.errorTitle}</h1>
        <p className="text-muted text-sm leading-relaxed">{state.message}</p>
      </div>
    </div>
  );
}

export default function AcceptInvitationPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-background flex items-center justify-center">
          <Spinner size="lg" />
        </div>
      }
    >
      <AcceptInvitationContent />
    </Suspense>
  );
}
