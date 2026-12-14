import { create } from 'zustand';

export type AuthModalMode = 'signin' | 'signup';

interface ShellState {
  isSidebarOpen: boolean;
  isBannerDismissed: boolean;
  isMembershipModalOpen: boolean;
  isGamesModalOpen: boolean;
  authModalMode: AuthModalMode | null;
  toggleSidebar: () => void;
  setSidebarOpen: (open: boolean) => void;
  dismissBanner: () => void;
  setMembershipModalOpen: (open: boolean) => void;
  setGamesModalOpen: (open: boolean) => void;
  openAuthModal: (mode: AuthModalMode) => void;
  closeAuthModal: () => void;
}

export const useShellStore = create<ShellState>((set) => ({
  isSidebarOpen: true,
  isBannerDismissed: false,
  isMembershipModalOpen: false,
  isGamesModalOpen: false,
  authModalMode: null,
  toggleSidebar: () => set((state) => ({ isSidebarOpen: !state.isSidebarOpen })),
  setSidebarOpen: (isSidebarOpen) => set({ isSidebarOpen }),
  dismissBanner: () => set({ isBannerDismissed: true }),
  setMembershipModalOpen: (isMembershipModalOpen) => set({ isMembershipModalOpen }),
  setGamesModalOpen: (isGamesModalOpen) => set({ isGamesModalOpen }),
  openAuthModal: (authModalMode) => set({ authModalMode }),
  closeAuthModal: () => set({ authModalMode: null }),
}));

