import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { AudioPlayer } from './AudioPlayer';

describe('AudioPlayer', () => {
  it('cycles playback speed and handles close', async () => {
    const user = userEvent.setup();
    const onClose = vi.fn();

    render(
      <AudioPlayer
        title="Dark Editorial UIs"
        paragraphs={['Paragraph one.', 'Paragraph two.']}
        isOpen={true}
        onClose={onClose}
      />,
    );

    const speedBtn = screen.getByRole('button', { name: 'Playback speed' });
    expect(speedBtn).toHaveTextContent('1x');
    await user.click(speedBtn);
    expect(speedBtn).toHaveTextContent('1.25x');

    await user.click(screen.getByRole('button', { name: 'Close audio player' }));
    expect(onClose).toHaveBeenCalledTimes(1);
  });
});

