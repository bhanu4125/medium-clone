import { z } from 'zod';

export const clapParamsSchema = z.object({
  id: z.string().trim().min(1, 'Article ID is required'),
});

export const clapBodySchema = z.object({
  increment: z.number().int().min(1).max(50).default(1),
});

export type ClapParamsInput = z.infer<typeof clapParamsSchema>;
export type ClapBodyInput = z.infer<typeof clapBodySchema>;

