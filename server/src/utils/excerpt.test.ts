import { describe, expect, it } from 'vitest';
import { buildArticleExcerpt } from './excerpt.js';

describe('buildArticleExcerpt', () => {
  it('strips HTML tags and truncates at word boundary', () => {
    const excerpt = buildArticleExcerpt(
      '<h1>Title</h1><p>Designing dark editorial interfaces with clean contrast.</p>',
      36,
    );
    expect(excerpt).toBe('Title Designing dark editorial…');
  });
});
