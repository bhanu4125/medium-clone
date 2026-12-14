import { z } from 'zod';

export const searchQuerySchema = z.object({
  q: z
    .string()
    .trim()
    .min(1, 'Search query cannot be empty')
    .max(100, 'Search query cannot exceed 100 characters'),
  limit: z.coerce.number().int().min(1).max(20).default(5),
});

export type SearchQueryInput = z.infer<typeof searchQuerySchema>;

