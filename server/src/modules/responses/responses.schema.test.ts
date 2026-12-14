import { describe, expect, it } from 'vitest';
import {
  clapResponseSchema,
  createResponseSchema,
  getResponsesQuerySchema,
} from './responses.schema.js';

describe('responses schemas', () => {
  it('validates createResponseSchema and sort query', () => {
    expect(getResponsesQuerySchema.parse({}).sort).toBe('relevant');
    expect(createResponseSchema.parse({ body: 'Thoughtful piece!' })).toEqual({
      body: 'Thoughtful piece!',
    });
    expect(createResponseSchema.safeParse({ body: '   ' }).success).toBe(false);
  });

  it('validates clapResponseSchema bounds', () => {
    expect(clapResponseSchema.parse({}).increment).toBe(1);
    expect(clapResponseSchema.safeParse({ increment: 55 }).success).toBe(false);
  });
});

