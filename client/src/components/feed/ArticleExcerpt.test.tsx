import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { ArticleExcerpt } from './ArticleExcerpt';

describe('ArticleExcerpt', () => {
  it('renders truncated excerpt and hides when empty', () => {
    const { container, rerender } = render(<ArticleExcerpt text={null} />);
    expect(container.firstChild).toBeNull();

    rerender(<ArticleExcerpt text="Clean editorial typography." />);
    expect(screen.getByText('Clean editorial typography.')).toBeInTheDocument();
  });
});
