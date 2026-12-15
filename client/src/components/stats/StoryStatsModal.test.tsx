import { render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { StoryStatsModal } from './StoryStatsModal';

describe('StoryStatsModal', () => {
  it('renders views, reads, and computed read ratio', () => {
    render(
      <StoryStatsModal
        isOpen={true}
        onClose={vi.fn()}
        title="Dark Editorial UIs"
        views={200}
        reads={125}
      />,
    );

    expect(screen.getByText('Dark Editorial UIs')).toBeInTheDocument();
    expect(screen.getByText('62.5%')).toBeInTheDocument();
  });
});
