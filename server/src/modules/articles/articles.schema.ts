import { z } from 'zod';

export const feedQuerySchema = z.object({
  tab: z.enum(['for-you', 'featured']).default('for-you'),
  topic: z.string().trim().max(60).optional(),
  cursor: z.string().trim().min(1).optional(),
  limit: z.coerce.number().int().min(1).max(30).default(10),
});

export const staffPicksQuerySchema = z.object({
  limit: z.coerce.number().int().min(1).max(10).default(3),
});

export type FeedQueryInput = z.infer<typeof feedQuerySchema>;
export type StaffPicksQueryInput = z.infer<typeof staffPicksQuerySchema>;

