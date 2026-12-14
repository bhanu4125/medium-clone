'use client';

import Link from 'next/link';
import { Gamepad2, Menu, SquarePen } from 'lucide-react';
import { Button } from '@/components/ui';
import { useShellStore } from '@/stores/useShellStore';
import { MediumWordmark } from './MediumWordmark';
import { NotificationBell } from './NotificationBell';
import { SearchBar } from './SearchBar';
import { UserProfileMenu } from './UserProfileMenu';

export function TopNavbar() {
  const toggleSidebar = useShellStore((state) => state.toggleSidebar);
  const setGamesModalOpen = useShellStore((state) => state.setGamesModalOpen);

  return (
    <header className="sticky top-0 z-30 flex h-[57px] w-full items-center justify-between border-b border-[var(--border-hairline)] bg-[var(--bg-primary)]/95 px-4 backdrop-blur-sm sm:px-6">
      <div className="flex items-center gap-3 sm:gap-4">
        <button
          type="button"
          onClick={toggleSidebar}
          aria-label="Toggle navigation sidebar"
          className="rounded-full p-2 text-[var(--text-secondary)] transition-colors hover:bg-[var(--bg-hover)] hover:text-[var(--text-primary)]"
        >
          <Menu className="h-5 w-5" />
        </button>

        <Link href="/" aria-label="Medium home">
          <MediumWordmark />
        </Link>

        <div className="hidden md:block">
          <SearchBar />
        </div>
      </div>

      <div className="flex items-center gap-2 sm:gap-3">
        <Button
          variant="secondary"
          size="sm"
          onClick={() => setGamesModalOpen(true)}
          className="hidden sm:inline-flex"
        >
          <Gamepad2 className="h-4 w-4 text-[#FFC017]" />
          <span>Play Games</span>
        </Button>

        <Link
          href="/new-story"
          className="inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-sm text-[var(--text-secondary)] transition-colors hover:text-[var(--text-primary)]"
        >
          <SquarePen className="h-5 w-5" />
          <span className="hidden sm:inline">Write</span>
        </Link>

        <NotificationBell />
        <UserProfileMenu />
      </div>
    </header>
  );
}

