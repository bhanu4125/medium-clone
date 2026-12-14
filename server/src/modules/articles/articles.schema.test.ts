import { describe, expect, it } from 'vitest';
import { feedQuerySchema, staffPicksQuerySchema } from './articles.schema.js';

describe('articles schemas', () => {
  it('applies defaults for feedQuerySchema', () => {
    const parsed = feedQuerySchema.parse({});
    expect(parsed).toEqual({
      tab: 'for-you',
      limit: 10,
    });
  });

  it('validates featured tab, topic, cursor, and limit', () => {
    const parsed = feedQuerySchema.parse({
      tab: 'featured',
      topic: 'software-engineering',
      cursor: 'art_123',
      limit: '15',
    });
    expect(parsed).toEqual({
      tab: 'featured',
      topic: 'software-engineering',
      cursor: 'art_123',
      limit: 15,
    });
  });

  it('validates staffPicksQuerySchema bounds', () => {
    expect(staffPicksQuerySchema.parse({}).limit).toBe(3);
    expect(staffPicksQuerySchema.safeParse({ limit: 50 }).success).toBe(false);
  });
});

