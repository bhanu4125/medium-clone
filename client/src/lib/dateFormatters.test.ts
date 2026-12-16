import { describe, expect, it } from 'vitest';
import { formatEditorialDate } from './dateFormatters';

describe('formatEditorialDate', () => {
  it('formats valid dates and returns empty string for invalid dates', () => {
    expect(formatEditorialDate('2026-12-16T12:00:00Z')).toContain('2026');
    expect(formatEditorialDate('not-a-date')).toBe('');
  });
});
