import { describe, expect, it } from 'vitest';
import { formatCompactNumber } from './numberFormatters';

describe('formatCompactNumber', () => {
  it('formats integers, thousands, and millions cleanly', () => {
    expect(formatCompactNumber(520)).toBe('520');
    expect(formatCompactNumber(1420)).toBe('1.4K');
    expect(formatCompactNumber(2000000)).toBe('2M');
  });
});
