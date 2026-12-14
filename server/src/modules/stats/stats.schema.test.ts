import { describe, expect, it } from 'vitest';
import { statsRangeQuerySchema, storyStatsParamsSchema } from './stats.schema.js';

describe('stats schemas', () => {
  it('defaults range to 30d and validates 7d/30d/90d', () => {
    expect(statsRangeQuerySchema.parse({}).range).toBe('30d');
    expect(statsRangeQuerySchema.parse({ range: '7d' }).range).toBe('7d');
    expect(statsRangeQuerySchema.parse({ range: '90d' }).range).toBe('90d');
    expect(statsRangeQuerySchema.safeParse({ range: '365d' }).success).toBe(false);
  });

  it('validates story id params', () => {
    expect(storyStatsParamsSchema.parse({ id: 'art_1' })).toEqual({ id: 'art_1' });
  });
});

