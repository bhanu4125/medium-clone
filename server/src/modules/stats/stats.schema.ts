import { z } from 'zod';

export const statsRangeQuerySchema = z.object({
  range: z.enum(['7d', '30d', '90d']).default('30d'),
});

export const storyStatsParamsSchema = z.object({
  id: z.string().trim().min(1, 'Story ID is required'),
});

export type StatsRangeQueryInput = z.infer<typeof statsRangeQuerySchema>;

