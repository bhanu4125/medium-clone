import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { useAuthStore } from '@/stores/useAuthStore';
import { useShellStore } from '@/stores/useShellStore';
import { UserProfileMenu } from './UserProfileMenu';

const pushMock = vi.fn();
vi.mock('next/navigation', () => ({
  useRouter: () => ({ push: pushMock }),
}));

describe('UserProfileMenu', () => {
  beforeEach(() => {
    vi.clearAllMocks();
    useAuthStore.setState({ user: null });
    useShellStore.setState({ authModalMode: null });
  });

  it('shows Sign in and Get started buttons when logged out', async () => {
    const user = userEvent.setup();
    render(<UserProfileMenu />);

    await user.click(screen.getByRole('button', { name: 'Sign in' }));
    expect(useShellStore.getState().authModalMode).toBe('signin');
  });

  it('opens user dropdown menu when authenticated', async () => {
    const user = userEvent.setup();
    useAuthStore.setState({
      user: {
        id: 'u1',
        email: 'demo@medium.local',
        username: 'demoreader',
        name: 'Alex Mercer',
        bio: null,
        avatarUrl: null,
        isVerified: false,
        membershipTier: 'FREE',
      },
    });

    render(<UserProfileMenu />);
    await user.click(screen.getByRole('button', { name: 'Open user menu' }));
    expect(screen.getByRole('menuitem', { name: 'Library' })).toBeInTheDocument();
    expect(screen.getByRole('menuitem', { name: 'Stats' })).toBeInTheDocument();
  });
});

