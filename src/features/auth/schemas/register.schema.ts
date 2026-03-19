import { z } from 'zod';

export const registerSchema = z.object({
  firstName: z.string().min(1, 'Ime je obavezno').max(100),
  lastName: z.string().min(1, 'Prezime je obavezno').max(100),
  email: z.string().min(1, 'Email je obavezan').email('Neispravan format email adrese'),
  password: z
    .string()
    .min(8, 'Lozinka mora imati najmanje 8 karaktera')
    .regex(/[A-Z]/, 'Mora sadržati bar jedno veliko slovo')
    .regex(/[0-9]/, 'Mora sadržati bar jedan broj'),
  confirmPassword: z.string().min(1, 'Potvrdite lozinku'),
}).refine((data) => data.password === data.confirmPassword, {
  message: 'Lozinke se ne poklapaju',
  path: ['confirmPassword'],
});

export type RegisterFormValues = z.infer<typeof registerSchema>;
