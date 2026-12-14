import { HighlightColor } from '@prisma/client';
import { describe, expect, it } from 'vitest';
import { createHighlightSchema } from './highlights.schema.js';

describe('highlights schemas', () => {
  it('validates highlight quote, color, and offsets', () => {
    const parsed = createHighlightSchema.parse({
      quote: 'Typography disappears behind the ideas it carries.',
      note: 'Great opening line',
      color: HighlightColor.GREEN,
      startPos: 0,
      endPos: 50,
    });
    expect(parsed.color).toBe(HighlightColor.GREEN);
  });

  it('rejects endPos <= startPos', () => {
    const res = createHighlightSchema.safeParse({
      quote: 'Invalid range',
      startPos: 20,
      endPos: 10,
    });
    expect(res.success).toBe(false);
  });
});

