import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { ReadingListBadge } from './ReadingListBadge';

describe('ReadingListBadge', () => {
  it('pluralizes story count accurately', () => {
    const { rerender } = render(<ReadingListBadge count={1} />);
    expect(screen.getByText('1 story')).toBeInTheDocument();

    rerender(<ReadingListBadge count={4} />);
    expect(screen.getByText('4 stories')).toBeInTheDocument();
  });
});
