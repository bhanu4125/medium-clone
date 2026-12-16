import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { ArticleTagsRow } from './ArticleTagsRow';

describe('ArticleTagsRow', () => {
  it('renders clickable topic tag links', () => {
    render(<ArticleTagsRow tags={[{ id: '1', name: 'TypeScript', slug: 'typescript' }]} />);
    expect(screen.getByRole('link', { name: 'TypeScript' })).toHaveAttribute(
      'href',
      '/?topic=typescript',
    );
  });
});
