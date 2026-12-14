import { describe, expect, it } from 'vitest';
import { searchQuerySchema } from './search.schema.js';

describe('search schemas', () => {
  it('trims query and applies default limit', () => {
    expect(searchQuerySchema.parse({ q: '  typescript  ' })).toEqual({
      q: 'typescript',
      limit: 5,
    });
  });

  it('rejects empty query strings', () => {
    expect(searchQuerySchema.safeParse({ q: '   ' }).success).toBe(false);
  });
});

