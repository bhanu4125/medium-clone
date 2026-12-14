import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { beforeEach, describe, expect, it } from 'vitest';
import { useShellStore } from '@/stores/useShellStore';
import { WelcomeOfferBanner } from './WelcomeOfferBanner';

describe('WelcomeOfferBanner', () => {
  beforeEach(() => {
    useShellStore.setState({ isBannerDismissed: false, isMembershipModalOpen: false });
  });

  it('opens membership modal on Upgrade now click and dismisses on close', async () => {
    const user = userEvent.setup();
    render(<WelcomeOfferBanner />);

    await user.click(screen.getByRole('button', { name: 'Upgrade now' }));
    expect(useShellStore.getState().isMembershipModalOpen).toBe(true);

    await user.click(screen.getByRole('button', { name: 'Dismiss welcome offer' }));
    expect(useShellStore.getState().isBannerDismissed).toBe(true);
    expect(screen.queryByRole('region', { name: 'Welcome membership offer' })).not.toBeInTheDocument();
  });
});

