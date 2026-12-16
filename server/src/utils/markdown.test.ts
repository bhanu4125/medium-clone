import { describe, expect, it } from 'vitest';
import { extractHtmlHeadings } from './markdown.js';

describe('extractHtmlHeadings', () => {
  it('extracts h1 and h2 headings from article HTML', () => {
    const headings = extractHtmlHeadings(
      '<h1>Architecture</h1><p>Body</p><h2>Trade-offs</h2>',
    );
    expect(headings).toEqual(['Architecture', 'Trade-offs']);
  });
});
