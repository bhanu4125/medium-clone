import { describe, expect, it } from 'vitest';
import { getUtcDayStart, toIsoDateKey } from './dateRange.js';

describe('dateRange utilities', () => {
  it('returns UTC midnight date and YYYY-MM-DD key', () => {
    const start = getUtcDayStart(0);
    expect(start.getUTCHours()).toBe(0);
    expect(toIsoDateKey(new Date('2026-12-16T15:30:00Z'))).toBe('2026-12-16');
  });
});
