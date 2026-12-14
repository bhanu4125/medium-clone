import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { useShellStore } from '@/stores/useShellStore';
import { MembershipOfferModal } from './MembershipOfferModal';

const pushMock = vi.fn();
vi.mock('next/navigation', () => ({
  useRouter: () => ({ push: pushMock }),
}));

describe('MembershipOfferModal', () => {
  beforeEach(() => {
    vi.clearAllMocks();
    useShellStore.setState({ isMembershipModalOpen: true });
  });

  it('renders both membership tiers and navigates to /membership', async () => {
    const user = userEvent.setup();
    render(<MembershipOfferModal />);

    expect(screen.getByText('Medium Member')).toBeInTheDocument();
    expect(screen.getByText('Friend of Medium')).toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: 'Become a Friend' }));
    expect(useShellStore.getState().isMembershipModalOpen).toBe(false);
    expect(pushMock).toHaveBeenCalledWith('/membership');
  });
});

