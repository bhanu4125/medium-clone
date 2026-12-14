import { describe, expect, it } from 'vitest';
import { clapBodySchema, clapParamsSchema } from './claps.schema.js';

describe('claps schemas', () => {
  it('validates increment between 1 and 50 with default 1', () => {
    expect(clapBodySchema.parse({})).toEqual({ increment: 1 });
    expect(clapBodySchema.parse({ increment: 15 })).toEqual({ increment: 15 });
    expect(clapBodySchema.safeParse({ increment: 51 }).success).toBe(false);
    expect(clapBodySchema.safeParse({ increment: 0 }).success).toBe(false);
  });

  it('validates article id param', () => {
    expect(clapParamsSchema.parse({ id: 'art_1' })).toEqual({ id: 'art_1' });
    expect(clapParamsSchema.safeParse({ id: ' ' }).success).toBe(false);
  });
});

