import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { useShellStore } from '@/stores/useShellStore';
import { MobileNavDrawer } from './MobileNavDrawer';

describe('MobileNavDrawer', () => {
  it('renders mobile links and opens Play Games modal', async () => {
    const user = userEvent.setup();
    const onClose = vi.fn();
    useShellStore.setState({ isGamesModalOpen: false });

    render(<MobileNavDrawer isOpen={true} onClose={onClose} />);
    expect(screen.getByRole('link', { name: 'Library' })).toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: 'Play Games' }));
    expect(onClose).toHaveBeenCalledTimes(1);
    expect(useShellStore.getState().isGamesModalOpen).toBe(true);
  });
});
