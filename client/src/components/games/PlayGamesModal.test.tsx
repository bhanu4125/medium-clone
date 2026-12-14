import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { beforeEach, describe, expect, it } from 'vitest';
import { useShellStore } from '@/stores/useShellStore';
import { PlayGamesModal } from './PlayGamesModal';

describe('PlayGamesModal', () => {
  beforeEach(() => {
    useShellStore.setState({ isGamesModalOpen: true });
  });

  it('renders Daily Tech Word Grid and switches to CS & Literature Trivia', async () => {
    const user = userEvent.setup();
    render(<PlayGamesModal />);

    expect(screen.getByText('Medium Daily Games')).toBeInTheDocument();
    expect(screen.getByText('Find 4 groups of 4 related terms')).toBeInTheDocument();

    await user.click(screen.getByRole('tab', { name: 'CS & Literature Trivia' }));
    expect(screen.getByText(/literate programming/)).toBeInTheDocument();
  });
});

