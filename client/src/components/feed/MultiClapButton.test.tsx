import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { apiRequest } from '@/lib/api';
import { useAuthStore } from '@/stores/useAuthStore';
import { useShellStore } from '@/stores/useShellStore';
import { MultiClapButton } from './MultiClapButton';

vi.mock('@/lib/api', () => ({
  apiRequest: vi.fn().mockResolvedValue({ userClaps: 1, totalClaps: 101 }),
}));

describe('MultiClapButton', () => {
  beforeEach(() => {
    vi.clearAllMocks();
    useShellStore.setState({ authModalMode: null });
    useAuthStore.setState({ user: null });
  });

  it('opens sign-in modal when unauthenticated', async () => {
    const user = userEvent.setup();
    render(<MultiClapButton articleId="a1" initialTotalClaps={100} />);

    await user.click(screen.getByRole('button', { name: /Clap for story/ }));
    expect(useShellStore.getState().authModalMode).toBe('signin');
  });

  it('increments claps optimistically and calls API when authenticated', async () => {
    const user = userEvent.setup();
    useAuthStore.setState({
      user: {
        id: 'u1',
        email: 'demo@medium.local',
        username: 'demoreader',
        name: 'Alex',
        bio: null,
        avatarUrl: null,
        isVerified: false,
        membershipTier: 'FREE',
      },
    });

    render(<MultiClapButton articleId="a1" initialTotalClaps={11500} />);
    await user.click(screen.getByRole('button', { name: /Clap for story/ }));

    expect(apiRequest).toHaveBeenCalledWith(
      '/articles/a1/clap',
      expect.objectContaining({ method: 'POST' }),
    );
    expect(screen.getByText('+1')).toBeInTheDocument();
  });
});

