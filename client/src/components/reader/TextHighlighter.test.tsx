import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { TextHighlighter } from './TextHighlighter';

describe('TextHighlighter', () => {
  it('triggers highlight and margin note callbacks', async () => {
    const user = userEvent.setup();
    const onHighlight = vi.fn();
    const onOpenMarginNotes = vi.fn();

    render(
      <TextHighlighter
        selectedText="Typography disappears behind ideas."
        authorName="Marcus Vance"
        storyTitle="Editorial UI"
        onHighlight={onHighlight}
        onOpenMarginNotes={onOpenMarginNotes}
      />,
    );

    await user.click(screen.getByRole('button', { name: 'Highlight' }));
    expect(onHighlight).toHaveBeenCalledWith('Typography disappears behind ideas.');

    await user.click(screen.getByRole('button', { name: 'Add Margin Note' }));
    expect(onOpenMarginNotes).toHaveBeenCalledTimes(1);
  });
});
