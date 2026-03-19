import { useMutation } from '@tanstack/react-query';
import { useRouter, useSearchParams } from 'next/navigation';
import { authApi } from '@/lib/api/auth.api';
import { useAuthStore } from '@/stores/authStore';
import type { LoginRequestDto } from '@/types/auth.types';

export function useLogin() {
  const { setSession } = useAuthStore();
  const router = useRouter();
  const searchParams = useSearchParams();

  return useMutation({
    mutationFn: (data: LoginRequestDto) => authApi.login(data),
    onSuccess: (session) => {
      setSession(session.accessToken, session.user);
      const from = searchParams.get('from') ?? '/app/dashboard';
      router.push(from);
    },
  });
}
