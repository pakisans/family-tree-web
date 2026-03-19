import { useMutation } from '@tanstack/react-query';
import { useRouter } from 'next/navigation';
import { authApi } from '@/lib/api/auth.api';
import { useAuthStore } from '@/stores/authStore';
import type { RegisterRequestDto } from '@/types/auth.types';

export function useRegister() {
  const { setSession } = useAuthStore();
  const router = useRouter();

  return useMutation({
    mutationFn: (data: RegisterRequestDto) => authApi.register(data),
    onSuccess: (session) => {
      setSession(session.accessToken, session.user);
      router.push('/app/dashboard');
    },
  });
}
