import { HighlightColor } from '@prisma/client';
import { z } from 'zod';

export const highlightArticleParamsSchema = z.object({
  id: z.string().trim().min(1, 'Article ID is required'),
});

export const highlightIdParamsSchema = z.object({
  id: z.string().trim().min(1, 'Highlight ID is required'),
});

export const createHighlightSchema = z
  .object({
    quote: z.string().trim().min(1, 'Highlighted quote is required').max(2000),
    note: z.string().trim().max(1000).nullable().optional(),
    color: z
      .enum([HighlightColor.YELLOW, HighlightColor.GREEN, HighlightColor.PINK])
      .default(HighlightColor.YELLOW),
    startPos: z.number().int().min(0),
    endPos: z.number().int().min(1),
  })
  .refine((data) => data.endPos > data.startPos, {
    message: 'endPos must be greater than startPos',
  });

export type CreateHighlightInput = z.infer<typeof createHighlightSchema>;

