'use client';

import { useEffect, type ReactNode } from 'react';
import { AuthModal } from '@/components/auth/AuthModal';
import { PlayGamesModal } from '@/components/games/PlayGamesModal';
import { ToastContainer } from '@/components/ui';
import { useAuthStore } from '@/stores/useAuthStore';
import { useShellStore } from '@/stores/useShellStore';
import { KeyboardShortcutsModal } from './KeyboardShortcutsModal';
import { LeftSidebar } from './LeftSidebar';
import { MembershipOfferModal } from './MembershipOfferModal';
import { MobileNavDrawer } from './MobileNavDrawer';
import { PrivacyToast } from './PrivacyToast';
import { TopNavbar } from './TopNavbar';
import { WelcomeOfferBanner } from './WelcomeOfferBanner';

interface GlobalShellProps {
  children: ReactNode;
}

export function GlobalShell({ children }: GlobalShellProps) {
  const fetchMe = useAuthStore((state) => state.fetchMe);
  const isSidebarOpen = useShellStore((state) => state.isSidebarOpen);
  const setSidebarOpen = useShellStore((state) => state.setSidebarOpen);

  useEffect(() => {
    void fetchMe();
  }, [fetchMe]);

  return (
    <div className="min-h-screen bg-[var(--bg-primary)] text-[var(--text-primary)]">
      <WelcomeOfferBanner />
      <TopNavbar />
      <MobileNavDrawer isOpen={!isSidebarOpen} onClose={() => setSidebarOpen(true)} />
      <div className="flex min-h-[calc(100vh-57px)]">
        <LeftSidebar />
        <main className="min-w-0 flex-1">{children}</main>
      </div>
      <PrivacyToast />
      <AuthModal />
      <MembershipOfferModal />
      <PlayGamesModal />
      <KeyboardShortcutsModal />
      <ToastContainer />
    </div>
  );
}

