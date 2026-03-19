import { RegisterForm } from '@/features/auth/components/RegisterForm';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Registracija',
  robots: { index: false },
};

export default function RegisterPage() {
  return (
    <div className="min-h-screen bg-background flex items-center justify-center px-4 py-16">
      <RegisterForm />
    </div>
  );
}
