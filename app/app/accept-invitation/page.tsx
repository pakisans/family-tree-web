'use client';

import { Suspense, useEffect, useState } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import { authApi } from '@/lib/api/auth.api';
import { useAuthStore } from '@/stores/authStore';
import { Spinner } from '@/components/ui/Spinner';
import { AlertCircleIcon } from '@/components/icons';

function AcceptInvitationContent() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const setSession = useAuthStore((s) => s.setSession);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const token = searchParams.get('token');
    if (!token) {
      setError('Link je neispravan ili je istekao.');
      return;
    }

    authApi
      .acceptInvitation({ token })
      .then((res) => {
        setSession(res.accessToken, res.user);
        router.replace('/app/dashboard');
      })
      .catch(() => {
        setError('Pozivnica je nevažeća ili je istekla. Molite vas kontaktirajte vlasnika porodice.');
      });
  }, [searchParams, router, setSession]);

  if (error) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center px-4">
        <div className="text-center max-w-sm">
          <div className="w-14 h-14 rounded-full bg-rose/10 flex items-center justify-center mx-auto mb-4">
            <AlertCircleIcon className="w-6 h-6 text-rose" />
          </div>
          <h1 className="font-display text-xl font-bold text-foreground mb-2">Greška</h1>
          <p className="text-muted text-sm leading-relaxed">{error}</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background flex items-center justify-center">
      <div className="text-center">
        <Spinner size="lg" />
        <p className="text-muted text-sm mt-4">Prihvatanje pozivnice...</p>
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
