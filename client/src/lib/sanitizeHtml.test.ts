import { describe, expect, it } from 'vitest';
import { stripHtmlTags } from './sanitizeHtml';

describe('stripHtmlTags', () => {
  it('removes HTML tags and normalizes whitespace', () => {
    expect(stripHtmlTags('<h1>Editorial</h1>  <p>Craft</p>')).toBe('Editorial Craft');
  });
});
