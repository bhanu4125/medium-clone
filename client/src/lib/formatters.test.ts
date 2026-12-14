import { describe, expect, it } from 'vitest';
import { formatClapCount, formatRelativeDate } from './formatters';

describe('formatters', () => {
  it('formats clap counts with K and M suffixes', () => {
    expect(formatClapCount(42)).toBe('42');
    expect(formatClapCount(1000)).toBe('1K');
    expect(formatClapCount(11500)).toBe('11.5K');
    expect(formatClapCount(1200000)).toBe('1.2M');
  });

  it('formats relative dates cleanly', () => {
    const twoDaysAgo = new Date(Date.now() - 2 * 24 * 60 * 60 * 1000);
    expect(formatRelativeDate(twoDaysAgo)).toBe('2d ago');
    expect(formatRelativeDate(null)).toBe('Just now');
  });
});

