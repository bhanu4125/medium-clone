import { describe, expect, it } from 'vitest';
import { estimateReadingTimeMins } from './readingTime';

describe('estimateReadingTimeMins', () => {
  it('estimates minimum 1 min and scales by word count', () => {
    expect(estimateReadingTimeMins('')).toBe(1);
    expect(estimateReadingTimeMins('word '.repeat(451))).toBe(3);
  });
});
