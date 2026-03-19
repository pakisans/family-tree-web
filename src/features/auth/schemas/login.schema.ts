import { z } from 'zod';

export const loginSchema = z.object({
  email: z.string().min(1, 'Email je obavezan').email('Neispravan format email adrese'),
  password: z.string().min(1, 'Lozinka je obavezna'),
});

export type LoginFormValues = z.infer<typeof loginSchema>;
