import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { StoryStatusBadge } from './StoryStatusBadge';

describe('StoryStatusBadge', () => {
  it('renders Draft, Published, and Unlisted labels', () => {
    const { rerender } = render(<StoryStatusBadge status="DRAFT" />);
    expect(screen.getByText('Draft')).toBeInTheDocument();

    rerender(<StoryStatusBadge status="PUBLISHED" />);
    expect(screen.getByText('Published')).toBeInTheDocument();

    rerender(<StoryStatusBadge status="UNLISTED" />);
    expect(screen.getByText('Unlisted')).toBeInTheDocument();
  });
});
