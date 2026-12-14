import { ArticleStatus } from '@prisma/client';
import { z } from 'zod';

export const createArticleSchema = z.object({
  title: z.string().trim().min(1, 'Title is required').max(200).default('Untitled story'),
  subtitle: z.string().trim().max(300).nullable().optional(),
  content: z.string().default(''),
  excerpt: z.string().trim().max(400).nullable().optional(),
  coverImageUrl: z.string().trim().url().nullable().optional(),
  isMemberOnly: z.boolean().default(false),
  publicationId: z.string().trim().min(1).nullable().optional(),
  tags: z.array(z.string().trim().min(1).max(40)).max(5, 'Maximum 5 tags allowed').optional(),
});

export const updateArticleSchema = z
  .object({
    title: z.string().trim().min(1).max(200).optional(),
    subtitle: z.string().trim().max(300).nullable().optional(),
    content: z.string().optional(),
    excerpt: z.string().trim().max(400).nullable().optional(),
    coverImageUrl: z.string().trim().url().nullable().optional(),
    isMemberOnly: z.boolean().optional(),
    publicationId: z.string().trim().min(1).nullable().optional(),
    tags: z.array(z.string().trim().min(1).max(40)).max(5, 'Maximum 5 tags allowed').optional(),
  })
  .refine((data) => Object.keys(data).length > 0, {
    message: 'At least one field must be provided for update',
  });

export const publishArticleSchema = z.object({
  title: z.string().trim().min(1).max(200).optional(),
  subtitle: z.string().trim().max(300).nullable().optional(),
  excerpt: z.string().trim().max(400).nullable().optional(),
  coverImageUrl: z.string().trim().url().nullable().optional(),
  isMemberOnly: z.boolean().optional(),
  publicationId: z.string().trim().min(1).nullable().optional(),
  status: z.enum([ArticleStatus.PUBLISHED, ArticleStatus.UNLISTED]).default(ArticleStatus.PUBLISHED),
  tags: z.array(z.string().trim().min(1).max(40)).max(5, 'Maximum 5 tags allowed').optional(),
});

export const articleIdParamsSchema = z.object({
  id: z.string().trim().min(1, 'Article ID is required'),
});

export const articleSlugParamsSchema = z.object({
  slug: z.string().trim().min(1, 'Article slug is required'),
});

export const myStoriesQuerySchema = z.object({
  status: z
    .enum([ArticleStatus.DRAFT, ArticleStatus.PUBLISHED, ArticleStatus.UNLISTED])
    .default(ArticleStatus.DRAFT),
});

export type CreateArticleInput = z.infer<typeof createArticleSchema>;
export type UpdateArticleInput = z.infer<typeof updateArticleSchema>;
export type PublishArticleInput = z.infer<typeof publishArticleSchema>;
export type MyStoriesQueryInput = z.infer<typeof myStoriesQuerySchema>;

