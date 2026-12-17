import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { NextStoryCard } from './NextStoryCard';

describe('NextStoryCard', () => {
  it('links to next recommended story', () => {
    render(
      <NextStoryCard
        title="Zero-Bloat Monorepos"
        slug="zero-bloat-monorepos"
        authorName="Elena Rostova"
        readingTimeMins={8}
      />,
    );
    expect(screen.getByRole('link')).toHaveAttribute('href', '/p/zero-bloat-monorepos');
    expect(screen.getByText('Zero-Bloat Monorepos')).toBeInTheDocument();
  });
});
