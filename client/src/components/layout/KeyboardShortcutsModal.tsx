'use client';

import { useEffect, useState } from 'react';
import { Modal } from '@/components/ui';

const SHORTCUTS = [
  { keys: '⌘K / Ctrl+K', action: 'Focus instant search' },
  { keys: '?', action: 'Open keyboard shortcuts' },
  { keys: 'Enter', action: 'Create new editor block' },
  { keys: 'Esc', action: 'Close active modal or popover' },
];

export function KeyboardShortcutsModal() {
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      const tag = (event.target as HTMLElement | null)?.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA') return;
      if (event.key === '?') {
        event.preventDefault();
        setIsOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  return (
    <Modal
      isOpen={isOpen}
      onClose={() => setIsOpen(false)}
      title="Keyboard shortcuts"
      description="Navigate Medium faster from your keyboard."
    >
      <div className="divide-y divide-[var(--border-hairline)]">
        {SHORTCUTS.map((s) => (
          <div key={s.keys} className="flex items-center justify-between py-2.5 text-sm">
            <span className="text-[var(--text-secondary)]">{s.action}</span>
            <kbd className="rounded border border-[var(--border-hairline)] bg-[var(--bg-primary)] px-2 py-0.5 font-mono text-xs">
              {s.keys}
            </kbd>
          </div>
        ))}
      </div>
    </Modal>
  );
}
