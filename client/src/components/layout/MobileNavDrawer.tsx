'use client';

import Link from 'next/link';
import { AnimatePresence, motion } from 'framer-motion';
import { BarChart3, BookMarked, FileText, Gamepad2, Home, X } from 'lucide-react';
import { useShellStore } from '@/stores/useShellStore';

interface MobileNavDrawerProps {
  isOpen: boolean;
  onClose: () => void;
}

const MOBILE_LINKS = [
  { href: '/', label: 'Home', icon: Home },
  { href: '/library', label: 'Library', icon: BookMarked },
  { href: '/me/stories', label: 'Stories', icon: FileText },
  { href: '/me/stats', label: 'Stats', icon: BarChart3 },
];

export function MobileNavDrawer({ isOpen, onClose }: MobileNavDrawerProps) {
  const setGamesModalOpen = useShellStore((s) => s.setGamesModalOpen);

  return (
    <AnimatePresence>
      {isOpen ? (
        <div
          className="fixed inset-0 z-50 flex lg:hidden"
          role="dialog"
          aria-label="Mobile navigation"
        >
          <div onClick={onClose} className="fixed inset-0 bg-black/60" />
          <motion.nav
            initial={{ x: '-100%' }}
            animate={{ x: 0 }}
            exit={{ x: '-100%' }}
            transition={{ type: 'spring', stiffness: 380, damping: 34 }}
            className="relative z-10 flex h-full w-64 flex-col border-r border-[var(--border-hairline)] bg-[var(--bg-primary)] p-5"
          >
            <div className="flex items-center justify-between border-b border-[var(--border-hairline)] pb-4">
              <span className="font-serif text-xl font-bold">Medium</span>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close mobile menu"
                className="rounded-full p-1 text-[var(--text-secondary)] hover:bg-[var(--bg-hover)]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="mt-4 space-y-1">
              {MOBILE_LINKS.map((item) => {
                const Icon = item.icon;
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={onClose}
                    className="flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm text-[var(--text-secondary)] hover:bg-[var(--bg-hover)] hover:text-[var(--text-primary)]"
                  >
                    <Icon className="h-4 w-4" />
                    <span>{item.label}</span>
                  </Link>
                );
              })}

              <button
                type="button"
                onClick={() => {
                  onClose();
                  setGamesModalOpen(true);
                }}
                className="flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-left text-sm text-[var(--text-secondary)] hover:bg-[var(--bg-hover)] hover:text-[var(--text-primary)]"
              >
                <Gamepad2 className="h-4 w-4 text-[#FFC017]" />
                <span>Play Games</span>
              </button>
            </div>
          </motion.nav>
        </div>
      ) : null}
    </AnimatePresence>
  );
}
