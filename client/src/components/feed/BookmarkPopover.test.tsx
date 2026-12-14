import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { useAuthStore } from '@/stores/useAuthStore';
import { useToastStore } from '@/stores/useToastStore';
import { BookmarkPopover } from './BookmarkPopover';

vi.mock('@/lib/api', () => ({
  apiRequest: vi.fn().mockResolvedValue({}),
}));

describe('BookmarkPopover', () => {
  beforeEach(() => {
    useToastStore.setState({ toasts: [] });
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

  it('opens reading list popover and saves article to Reading list', async () => {
    const user = userEvent.setup();
    render(<BookmarkPopover articleId="a1" />);

    await user.click(screen.getByRole('button', { name: 'Save to reading list' }));
    await user.click(screen.getByRole('button', { name: 'Reading list' }));

    expect(useToastStore.getState().toasts[0]?.message).toBe('Saved to Reading list');
  });
});

