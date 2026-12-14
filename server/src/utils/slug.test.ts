import { describe, expect, it } from 'vitest';
import { generateArticleSlug } from './slug.js';

describe('generateArticleSlug', () => {
  it('normalizes title into lowercase hyphenated slug with unique hex suffix', () => {
    const slug = generateArticleSlug('Designing Dark Editorial UIs in 2026!');
    expect(slug).toMatch(/^designing-dark-editorial-uis-in-2026-[a-f0-9]{8}$/);
  });

  it('falls back to story-<hex> when title has no alphanumeric characters', () => {
    const slug = generateArticleSlug('!!! ???');
    expect(slug).toMatch(/^story-[a-f0-9]{8}$/);
  });
});

