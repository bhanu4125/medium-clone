import { describe, expect, it } from 'vitest';
import { countWordsFromHtml } from './wordCount.js';

describe('countWordsFromHtml', () => {
  it('counts words accurately after stripping HTML tags', () => {
    expect(countWordsFromHtml('')).toBe(0);
    expect(countWordsFromHtml('<h1>Title</h1><p>One two three</p>')).toBe(4);
  });
});
