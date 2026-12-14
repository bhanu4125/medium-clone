import { z } from 'zod';

export const submitGameScoreSchema = z.object({
  gameType: z.enum(['CONNECTIONS', 'TRIVIA']),
  score: z.number().int().min(0).max(10000),
  won: z.boolean().default(true),
});

export type SubmitGameScoreInput = z.infer<typeof submitGameScoreSchema>;

