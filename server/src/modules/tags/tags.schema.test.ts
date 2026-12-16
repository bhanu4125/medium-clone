import { describe, expect, it } from 'vitest';
import { trendingTagsQuerySchema } from './tags.schema.js';

describe('tags schemas', () => {
  it('defaults limit to 10 and enforces bounds', () => {
    expect(trendingTagsQuerySchema.parse({}).limit).toBe(10);
    expect(trendingTagsQuerySchema.safeParse({ limit: 50 }).success).toBe(false);
  });
});
