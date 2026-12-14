import { beforeEach, describe, expect, it } from 'vitest';
import { useShellStore } from './useShellStore';

describe('useShellStore', () => {
  beforeEach(() => {
    useShellStore.setState({
      isSidebarOpen: true,
      isBannerDismissed: false,
      isMembershipModalOpen: false,
      isGamesModalOpen: false,
      authModalMode: null,
    });
  });

  it('toggles sidebar, banner dismissal, and auth modal mode', () => {
    useShellStore.getState().toggleSidebar();
    expect(useShellStore.getState().isSidebarOpen).toBe(false);

    useShellStore.getState().dismissBanner();
    expect(useShellStore.getState().isBannerDismissed).toBe(true);

    useShellStore.getState().openAuthModal('signin');
    expect(useShellStore.getState().authModalMode).toBe('signin');

    useShellStore.getState().closeAuthModal();
    expect(useShellStore.getState().authModalMode).toBeNull();
  });
});

