import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { useAuthStore } from '@/stores/useAuthStore';
import { PaywallGate } from './PaywallGate';

describe('PaywallGate', () => {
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

  it('unlocks membership for free user on 1-click button', async () => {
    const user = userEvent.setup();
    const onUnlock = vi.fn();

    render(<PaywallGate onUnlock={onUnlock} />);
    await user.click(
      screen.getByRole('button', { name: 'Unlock with 1-Click Demo Membership' }),
    );

    expect(useAuthStore.getState().user?.membershipTier).toBe('MEMBER');
    expect(onUnlock).toHaveBeenCalledTimes(1);
  });
});
