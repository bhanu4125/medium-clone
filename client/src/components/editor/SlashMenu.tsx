'use client';

import { Code2, ImageIcon, Minus, Youtube } from 'lucide-react';
import type { BlockType } from '@/types/editor';

interface SlashMenuProps {
  onInsertBlock: (type: BlockType) => void;
}

const MENU_ITEMS: Array<{ type: BlockType; label: string; icon: typeof ImageIcon }> = [
  { type: 'image', label: 'Image', icon: ImageIcon },
  { type: 'code', label: 'Code block', icon: Code2 },
  { type: 'embed', label: 'Embed (YouTube / Gist)', icon: Youtube },
  { type: 'divider', label: 'Section divider', icon: Minus },
];

export function SlashMenu({ onInsertBlock }: SlashMenuProps) {
  return (
    <div
      role="menu"
      aria-label="Insert block"
      className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-hairline)] bg-[var(--bg-elevated)] px-2.5 py-1.5 shadow-lg"
    >
      {MENU_ITEMS.map((item) => {
        const Icon = item.icon;
        return (
          <button
            key={item.type}
            type="button"
            role="menuitem"
            onClick={() => onInsertBlock(item.type)}
            aria-label={item.label}
            title={item.label}
            className="rounded-full p-1.5 text-[var(--text-secondary)] transition-colors hover:bg-[var(--bg-hover)] hover:text-[var(--text-primary)]"
          >
            <Icon className="h-4 w-4" />
          </button>
        );
      })}
    </div>
  );
}

