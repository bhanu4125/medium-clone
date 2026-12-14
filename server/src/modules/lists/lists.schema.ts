import { z } from 'zod';

export const createListSchema = z.object({
  name: z
    .string()
    .trim()
    .min(1, 'List name is required')
    .max(120, 'List name cannot exceed 120 characters'),
  description: z
    .string()
    .trim()
    .max(300, 'Description cannot exceed 300 characters')
    .optional(),
  isPrivate: z.boolean().default(false),
});

export const listIdParamsSchema = z.object({
  id: z.string().trim().min(1, 'List ID is required'),
});

export const listItemParamsSchema = z.object({
  id: z.string().trim().min(1, 'List ID is required'),
  articleId: z.string().trim().min(1, 'Article ID is required'),
});

export const addListItemSchema = z.object({
  articleId: z.string().trim().min(1, 'Article ID is required'),
  note: z.string().trim().max(280, 'Note cannot exceed 280 characters').optional(),
});

export type CreateListInput = z.infer<typeof createListSchema>;
export type AddListItemInput = z.infer<typeof addListItemSchema>;
export type ListIdParamsInput = z.infer<typeof listIdParamsSchema>;
export type ListItemParamsInput = z.infer<typeof listItemParamsSchema>;

