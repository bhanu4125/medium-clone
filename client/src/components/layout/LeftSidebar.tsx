'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { AnimatePresence, motion } from 'framer-motion';
import { BarChart3, BookMarked, FileText, Home, User } from 'lucide-react';
import { Avatar } from '@/components/ui';
import { cn } from '@/lib/cn';
import { useAuthStore } from '@/stores/useAuthStore';
import { useShellStore } from '@/stores/useShellStore';
import type { FollowingSummary } from '@/types/domain';

const DEFAULT_FOLLOWING: FollowingSummary[] = [
  {
    id: 'pub_1',
    name: 'The Craft of Software',
    username: 'the-craft-of-software',
    avatarUrl: 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=80&h=80&fit=crop',
    type: 'publication',
  },
  {
    id: 'auth_1',
    name: 'Elena Rostova',
    username: 'elenarostova',
    avatarUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=80&h=80&fit=crop',
    type: 'author',
  },
  {
    id: 'auth_2',
    name: 'Marcus Vance',
    username: 'marcusvance',
    avatarUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=80&h=80&fit=crop',
    type: 'author',
  },
];

export function LeftSidebar() {
  const pathname = usePathname();
  const isSidebarOpen = useShellStore((state) => state.isSidebarOpen);
  const user = useAuthStore((state) => state.user);

  const profileHref = user ? `/@${user.username}` : '/@demoreader';

  const navItems = [
    { href: '/', label: 'Home', icon: Home },
    { href: '/library', label: 'Library', icon: BookMarked },
    { href: profileHref, label: 'Profile', icon: User },
    { href: '/me/stories', label: 'Stories', icon: FileText },
    { href: '/me/stats', label: 'Stats', icon: BarChart3 },
  ];

  return (
    <AnimatePresence initial={false}>
      {isSidebarOpen ? (
        <motion.aside
          initial={{ width: 0, opacity: 0 }}
          animate={{ width: 240, opacity: 1 }}
          exit={{ width: 0, opacity: 0 }}
          transition={{ duration: 0.2, ease: 'easeInOut' }}
          aria-label="Primary sidebar navigation"
          className="hidden shrink-0 overflow-hidden border-r border-[var(--border-hairline)] bg-[var(--bg-primary)] lg:block"
        >
          <div className="flex h-full w-[240px] flex-col px-4 py-6">
            <nav className="space-y-1">
              {navItems.map((item) => {
                const Icon = item.icon;
                const isActive = pathname === item.href;
                return (
                  <Link
                    key={item.label}
                    href={item.href}
                    className={cn(
                      'flex items-center gap-3.5 rounded-lg px-3 py-2.5 text-sm transition-colors',
                      isActive
                        ? 'font-medium text-[var(--text-primary)] bg-[var(--bg-elevated)]'
                        : 'text-[var(--text-secondary)] hover:bg-[var(--bg-hover)] hover:text-[var(--text-primary)]',
                    )}
                  >
                    <Icon className="h-5 w-5 shrink-0" />
                    <span>{item.label}</span>
                  </Link>
                );
              })}
            </nav>

            <div className="my-5 border-t border-[var(--border-hairline)]" />

            <div>
              <p className="px-3 text-xs font-semibold uppercase tracking-wider text-[var(--text-muted)]">
                Following
              </p>
              <div className="mt-3 space-y-1">
                {DEFAULT_FOLLOWING.map((entry) => {
                  const href =
                    entry.type === 'publication'
                      ? `/pub/${entry.username}`
                      : `/@${entry.username}`;
                  return (
                    <Link
                      key={entry.id}
                      href={href}
                      className="flex items-center gap-2.5 rounded-lg px-3 py-2 text-sm text-[var(--text-secondary)] transition-colors hover:bg-[var(--bg-hover)] hover:text-[var(--text-primary)]"
                    >
                      <Avatar
                        src={entry.avatarUrl}
                        name={entry.name}
                        size="xs"
                        shape={entry.type === 'publication' ? 'rounded' : 'circle'}
                      />
                      <span className="truncate">{entry.name}</span>
                    </Link>
                  );
                })}
              </div>
            </div>
          </div>
        </motion.aside>
      ) : null}
    </AnimatePresence>
  );
}

