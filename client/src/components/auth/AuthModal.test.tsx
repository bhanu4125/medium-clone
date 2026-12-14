import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { useAuthStore } from '@/stores/useAuthStore';
import { useShellStore } from '@/stores/useShellStore';
import { AuthModal } from './AuthModal';

describe('AuthModal', () => {
  beforeEach(() => {
    useShellStore.setState({ authModalMode: 'signin' });
    useAuthStore.setState({ user: null, isLoading: false, error: null });
  });

  it('switches between Sign in and Join Medium modes', async () => {
    const user = userEvent.setup();
    render(<AuthModal />);

    expect(screen.getByText('Welcome back.')).toBeInTheDocument();
    await user.click(screen.getByRole('button', { name: 'Create one' }));
    expect(screen.getByText('Join Medium.')).toBeInTheDocument();
  });

  it('triggers demo account login with 1 click', async () => {
    const user = userEvent.setup();
    const loginSpy = vi.fn().mockResolvedValue(undefined);
    useAuthStore.setState({ login: loginSpy });

    render(<AuthModal />);
    await user.click(screen.getByRole('button', { name: '1-Click Demo Account Login' }));

    expect(loginSpy).toHaveBeenCalledWith({
      email: 'demo@medium.local',
      password: 'MediumDemo2026!',
    });
  });
});

