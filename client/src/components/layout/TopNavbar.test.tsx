import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { useAuthStore } from '@/stores/useAuthStore';
import { useShellStore } from '@/stores/useShellStore';
import { TopNavbar } from './TopNavbar';

vi.mock('next/navigation', () => ({
  useRouter: () => ({ push: vi.fn() }),
}));

describe('TopNavbar', () => {
  beforeEach(() => {
    useAuthStore.setState({ user: null });
    useShellStore.setState({ isSidebarOpen: true, isGamesModalOpen: false });
  });

  it('toggles sidebar and opens Play Games modal', async () => {
    const user = userEvent.setup();
    render(<TopNavbar />);

    await user.click(screen.getByRole('button', { name: 'Toggle navigation sidebar' }));
    expect(useShellStore.getState().isSidebarOpen).toBe(false);

    await user.click(screen.getByRole('button', { name: 'Play Games' }));
    expect(useShellStore.getState().isGamesModalOpen).toBe(true);
  });
});

