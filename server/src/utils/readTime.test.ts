import { describe, expect, it } from 'vitest';
import { calculateReadTimeMins } from './readTime.js';

describe('calculateReadTimeMins', () => {
  it('returns 1 minute minimum for empty or short text', () => {
    expect(calculateReadTimeMins('')).toBe(1);
    expect(calculateReadTimeMins('Short editorial note.')).toBe(1);
  });

  it('rounds up based on 225 words per minute', () => {
    const words451 = Array.from({ length: 451 }, () => 'word').join(' ');
    expect(calculateReadTimeMins(words451)).toBe(3);
  });
});

