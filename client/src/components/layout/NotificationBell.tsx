'use client';

import { useState } from 'react';
import { Bell } from 'lucide-react';
import { cn } from '@/lib/cn';

interface NotificationItem {
  id: string;
  message: string;
  timeAgo: string;
  isRead: boolean;
}

const INITIAL_NOTIFICATIONS: NotificationItem[] = [
  {
    id: 'n1',
    message: 'Elena Rostova published "Zero-Bloat TypeScript Monorepos at Scale"',
    timeAgo: '2h ago',
    isRead: false,
  },
  {
    id: 'n2',
    message: 'Marcus Vance clapped for your response',
    timeAgo: '1d ago',
    isRead: true,
  },
];

export function NotificationBell() {
  const [open, setOpen] = useState(false);
  const [items, setItems] = useState<NotificationItem[]>(INITIAL_NOTIFICATIONS);

  const unreadCount = items.filter((n) => !n.isRead).length;

  const markAllRead = () => {
    setItems((prev) => prev.map((item) => ({ ...item, isRead: true })));
  };

  return (
    <div className="relative">
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-label="Notifications"
        className="relative rounded-full p-2 text-[var(--text-secondary)] transition-colors hover:bg-[var(--bg-hover)] hover:text-[var(--text-primary)]"
      >
        <Bell className="h-5 w-5" />
        {unreadCount > 0 ? (
          <span
            aria-label={`${unreadCount} unread notifications`}
            className="absolute right-1.5 top-1.5 flex h-4 min-w-[16px] items-center justify-center rounded-full bg-[#1A8917] px-1 text-[10px] font-bold text-white"
          >
            {unreadCount}
          </span>
        ) : null}
      </button>

      {open ? (
        <div
          role="dialog"
          aria-label="Notifications panel"
          className="absolute right-0 z-40 mt-2 w-80 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-elevated)] p-3 shadow-2xl"
        >
          <div className="flex items-center justify-between border-b border-[var(--border-hairline)] pb-2">
            <span className="text-sm font-semibold text-[var(--text-primary)]">Notifications</span>
            {unreadCount > 0 ? (
              <button
                type="button"
                onClick={markAllRead}
                className="text-xs text-[#1A8917] hover:underline"
              >
                Mark all read
              </button>
            ) : null}
          </div>
          <div className="mt-2 space-y-1">
            {items.map((item) => (
              <div
                key={item.id}
                className={cn(
                  'rounded-lg px-2.5 py-2 text-xs',
                  item.isRead ? 'text-[var(--text-secondary)]' : 'bg-[var(--bg-subtle)] text-[var(--text-primary)]',
                )}
              >
                <p>{item.message}</p>
                <p className="mt-1 text-[11px] text-[var(--text-muted)]">{item.timeAgo}</p>
              </div>
            ))}
          </div>
        </div>
      ) : null}
    </div>
  );
}

