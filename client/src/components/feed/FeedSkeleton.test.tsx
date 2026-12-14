import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { FeedSkeleton } from './FeedSkeleton';

describe('FeedSkeleton', () => {
  it('renders requested number of loading skeleton cards', () => {
    render(<FeedSkeleton count={2} />);
    const container = screen.getByLabelText('Loading stories');
    expect(container.children).toHaveLength(2);
  });
});

