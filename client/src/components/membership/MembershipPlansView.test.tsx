import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { useAuthStore } from '@/stores/useAuthStore';
import { MembershipPlansView } from './MembershipPlansView';

vi.mock('@/lib/api', () => ({
  apiRequest: vi.fn().mockResolvedValue({
    user: {
      id: 'u1',
      email: 'demo@medium.local',
      username: 'demoreader',
      name: 'Alex',
      bio: null,
      avatarUrl: null,
      isVerified: false,
      membershipTier: 'FRIEND_OF_MEDIUM',
    },
  }),
}));

describe('MembershipPlansView', () => {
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

  it('toggles billing cycle and upgrades to Friend of Medium', async () => {
    const user = userEvent.setup();
    render(<MembershipPlansView />);

    await user.click(screen.getByRole('button', { name: 'Monthly' }));
    expect(screen.getByText('$15.00')).toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: 'Select Friend of Medium' }));
    expect(useAuthStore.getState().user?.membershipTier).toBe('FRIEND_OF_MEDIUM');
  });
});
