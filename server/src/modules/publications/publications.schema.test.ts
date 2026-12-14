import { describe, expect, it } from 'vitest';
import {
  createPublicationSchema,
  publicationIdParamsSchema,
  publicationSlugParamsSchema,
  publicationStoriesQuerySchema,
} from './publications.schema.js';

describe('publications schemas', () => {
  it('validates createPublicationSchema and optional slug format', () => {
    const parsed = createPublicationSchema.parse({
      name: 'The Craft of Software',
      slug: 'the-craft-of-software',
      tagline: 'Humane software engineering',
    });
    expect(parsed.slug).toBe('the-craft-of-software');
    expect(
      createPublicationSchema.safeParse({ name: 'Bad', slug: 'Invalid Slug!' }).success,
    ).toBe(false);
  });

  it('validates params and tab query defaults', () => {
    expect(publicationSlugParamsSchema.parse({ slug: 'ai-weekly' }).slug).toBe('ai-weekly');
    expect(publicationIdParamsSchema.parse({ id: 'pub_1' }).id).toBe('pub_1');
    expect(publicationStoriesQuerySchema.parse({}).tab).toBe('latest');
  });
});

