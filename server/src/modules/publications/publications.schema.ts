import { z } from 'zod';

export const createPublicationSchema = z.object({
  name: z.string().trim().min(2, 'Publication name must be at least 2 characters').max(80),
  slug: z
    .string()
    .trim()
    .min(2)
    .max(60)
    .regex(/^[a-z0-9-]+$/, 'Slug may only contain lowercase letters, numbers, and hyphens')
    .optional(),
  tagline: z.string().trim().max(180).optional(),
  description: z.string().trim().max(500).optional(),
  avatarUrl: z.string().trim().url().nullable().optional(),
  coverUrl: z.string().trim().url().nullable().optional(),
});

export const publicationSlugParamsSchema = z.object({
  slug: z.string().trim().min(1, 'Publication slug is required'),
});

export const publicationIdParamsSchema = z.object({
  id: z.string().trim().min(1, 'Publication ID is required'),
});

export const publicationStoriesQuerySchema = z.object({
  tab: z.enum(['latest', 'top', 'about']).default('latest'),
});

export type CreatePublicationInput = z.infer<typeof createPublicationSchema>;
export type PublicationStoriesQueryInput = z.infer<typeof publicationStoriesQuerySchema>;

