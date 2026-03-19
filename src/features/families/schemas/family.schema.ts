import { z } from 'zod';

const slugSchema = z
  .string()
  .min(1, 'Slug je obavezan')
  .max(200, 'Maksimalno 200 karaktera')
  .regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/, 'Slug može sadržati samo mala slova, brojeve i crtice (npr. moja-porodica)');

export const createFamilySchema = z.object({
  name: z.string().min(1, 'Naziv je obavezan').max(200, 'Maksimalno 200 karaktera'),
  slug: slugSchema,
  description: z.string().max(1000).optional(),
  originPlace: z.string().max(200).optional(),
  isPublic: z.boolean().default(false),
});

export const updateFamilySchema = createFamilySchema.extend({
  allowPublicTree: z.boolean().default(false),
  seoTitle: z.string().max(70).optional(),
  seoDescription: z.string().max(160).optional(),
});

export type CreateFamilyFormValues = z.infer<typeof createFamilySchema>;
export type UpdateFamilyFormValues = z.infer<typeof updateFamilySchema>;
