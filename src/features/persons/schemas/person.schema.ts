import { z } from 'zod';
import { Gender } from '@/types/base.types';

const dateOrEmpty = z
  .string()
  .optional()
  .refine((v) => !v || /^\d{4}-\d{2}-\d{2}$/.test(v), {
    message: 'Format datuma mora biti GGGG-MM-DD',
  });

export const personSchema = z.object({
  firstName: z.string().min(1, 'Ime je obavezno').max(100),
  lastName: z.string().max(100).optional(),
  // HTML <select> submits strings — coerce to number then validate as Gender enum
  gender: z.preprocess((v) => Number(v), z.nativeEnum(Gender)),
  birthDate: dateOrEmpty,
  deathDate: dateOrEmpty,
  birthPlace: z.string().max(200).optional(),
  deathPlace: z.string().max(200).optional(),
  biography: z.string().max(5000).optional(),
  isPublic: z.boolean().default(true),
});

export type PersonFormValues = z.infer<typeof personSchema>;
