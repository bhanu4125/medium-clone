import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { MarginNotesDrawer } from './MarginNotesDrawer';

describe('MarginNotesDrawer', () => {
  it('displays Top Highlight and deletes individual highlight', async () => {
    const user = userEvent.setup();
    const onDelete = vi.fn();

    render(
      <MarginNotesDrawer
        isOpen={true}
        onClose={vi.fn()}
        topHighlightQuote="Most highlighted quote"
        highlights={[
          { id: 'h1', quote: 'Personal note quote', note: 'Key idea', color: 'YELLOW' },
        ]}
        onDeleteHighlight={onDelete}
      />,
    );

    expect(screen.getByText('Top Highlight')).toBeInTheDocument();
    expect(screen.getByText('Key idea')).toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: 'Delete highlight' }));
    expect(onDelete).toHaveBeenCalledWith('h1');
  });
});
