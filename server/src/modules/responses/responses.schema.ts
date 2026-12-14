import { z } from 'zod';

export const responseArticleParamsSchema = z.object({
  id: z.string().trim().min(1, 'Article ID is required'),
});

export const responseIdParamsSchema = z.object({
  id: z.string().trim().min(1, 'Response ID is required'),
});

export const getResponsesQuerySchema = z.object({
  sort: z.enum(['relevant', 'recent']).default('relevant'),
});

export const createResponseSchema = z.object({
  body: z.string().trim().min(1, 'Response body cannot be empty').max(4000),
  parentId: z.string().trim().min(1).nullable().optional(),
});

export const clapResponseSchema = z.object({
  increment: z.number().int().min(1).max(50).default(1),
});

export type GetResponsesQueryInput = z.infer<typeof getResponsesQuerySchema>;
export type CreateResponseInput = z.infer<typeof createResponseSchema>;
export type ClapResponseInput = z.infer<typeof clapResponseSchema>;

