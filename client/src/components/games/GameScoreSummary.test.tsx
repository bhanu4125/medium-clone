import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { GameScoreSummary } from './GameScoreSummary';

describe('GameScoreSummary', () => {
  it('displays score, streak, and triggers Play again', async () => {
    const user = userEvent.setup();
    const onPlayAgain = vi.fn();

    render(<GameScoreSummary score={400} streak={5} won={true} onPlayAgain={onPlayAgain} />);
    expect(screen.getByText('400 pts')).toBeInTheDocument();
    await user.click(screen.getByRole('button', { name: 'Play again' }));
    expect(onPlayAgain).toHaveBeenCalledTimes(1);
  });
});
