import { ArticleStatus } from '@prisma/client';
import { describe, expect, it } from 'vitest';
import {
  createArticleSchema,
  myStoriesQuerySchema,
  publishArticleSchema,
  updateArticleSchema,
} from './articles.crud.schema.js';

describe('articles.crud schemas', () => {
  it('validates createArticleSchema with defaults and up to 5 tags', () => {
    const parsed = createArticleSchema.parse({
      title: 'My New Story',
      tags: ['TypeScript', 'Architecture'],
    });
    expect(parsed.title).toBe('My New Story');
    expect(parsed.isMemberOnly).toBe(false);
    expect(parsed.tags).toHaveLength(2);
  });

  it('rejects more than 5 tags', () => {
    const result = createArticleSchema.safeParse({
      title: 'Too Many Tags',
      tags: ['1', '2', '3', '4', '5', '6'],
    });
    expect(result.success).toBe(false);
  });

  it('rejects empty updateArticleSchema payloads', () => {
    expect(updateArticleSchema.safeParse({}).success).toBe(false);
  });

  it('validates publishArticleSchema and myStoriesQuerySchema', () => {
    expect(publishArticleSchema.parse({}).status).toBe(ArticleStatus.PUBLISHED);
    expect(myStoriesQuerySchema.parse({}).status).toBe(ArticleStatus.DRAFT);
    expect(myStoriesQuerySchema.parse({ status: 'UNLISTED' }).status).toBe(
      ArticleStatus.UNLISTED,
    );
  });
});

