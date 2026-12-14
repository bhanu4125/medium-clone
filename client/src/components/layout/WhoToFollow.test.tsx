import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { useAuthStore } from '@/stores/useAuthStore';
import { WhoToFollow } from './WhoToFollow';

vi.mock('@/lib/api', () => ({
  apiRequest: vi.fn().mockResolvedValue({ following: true }),
}));

describe('WhoToFollow', () => {
  beforeEach(() => {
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
  });

  it('toggles Follow to Following on click', async () => {
    const user = userEvent.setup();
    render(<WhoToFollow />);

    const followButtons = screen.getAllByRole('button', { name: 'Follow' });
    await user.click(followButtons[0]!);
    expect(screen.getByRole('button', { name: 'Following' })).toBeInTheDocument();
  });
});

