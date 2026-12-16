import { z } from 'zod';

export const trendingTagsQuerySchema = z.object({
  limit: z.coerce.number().int().min(1).max(25).default(10),
});

export type TrendingTagsQueryInput = z.infer<typeof trendingTagsQuerySchema>;
