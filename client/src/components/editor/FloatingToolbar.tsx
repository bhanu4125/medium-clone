'use client';

import { useState } from 'react';
import { Bold, Heading1, Heading2, Italic, Link2, Quote, Type } from 'lucide-react';
import { cn } from '@/lib/cn';
import type { BlockType } from '@/types/editor';

interface FloatingToolbarProps {
  activeType: BlockType;
  isDropCap?: boolean;
  onFormatType: (type: BlockType) => void;
  onToggleDropCap: () => void;
  onWrapSelection: (prefix: string, suffix: string) => void;
}

export function FloatingToolbar({
  activeType,
  isDropCap = false,
  onFormatType,
  onToggleDropCap,
  onWrapSelection,
}: FloatingToolbarProps) {
  const [showLinkInput, setShowLinkInput] = useState(false);
  const [linkUrl, setLinkUrl] = useState('');

  const applyLink = () => {
    const trimmed = linkUrl.trim();
    if (!trimmed) return;
    onWrapSelection(`[`, `](${trimmed})`);
    setLinkUrl('');
    setShowLinkInput(false);
  };

  return (
    <div
      role="toolbar"
      aria-label="Formatting toolbar"
      className="inline-flex flex-wrap items-center gap-1 rounded-lg border border-[var(--border-hairline)] bg-[#191919] px-2 py-1.5 text-[#E6E6E6] shadow-2xl"
    >
      <button
        type="button"
        aria-label="Bold"
        onClick={() => onWrapSelection('**', '**')}
        className="rounded p-1.5 hover:bg-white/10"
      >
        <Bold className="h-4 w-4" />
      </button>
      <button
        type="button"
        aria-label="Italic"
        onClick={() => onWrapSelection('*', '*')}
        className="rounded p-1.5 hover:bg-white/10"
      >
        <Italic className="h-4 w-4" />
      </button>
      <button
        type="button"
        aria-label="Add link"
        onClick={() => setShowLinkInput((s) => !s)}
        className="rounded p-1.5 hover:bg-white/10"
      >
        <Link2 className="h-4 w-4" />
      </button>

      <span className="mx-1 h-4 w-px bg-[var(--border-hairline)]" />

      <button
        type="button"
        aria-label="Heading 1"
        onClick={() => onFormatType(activeType === 'heading1' ? 'paragraph' : 'heading1')}
        className={cn('rounded p-1.5 hover:bg-white/10', activeType === 'heading1' && 'text-[#FFC017]')}
      >
        <Heading1 className="h-4 w-4" />
      </button>
      <button
        type="button"
        aria-label="Heading 2"
        onClick={() => onFormatType(activeType === 'heading2' ? 'paragraph' : 'heading2')}
        className={cn('rounded p-1.5 hover:bg-white/10', activeType === 'heading2' && 'text-[#FFC017]')}
      >
        <Heading2 className="h-4 w-4" />
      </button>
      <button
        type="button"
        aria-label="Pull quote"
        onClick={() => onFormatType(activeType === 'quote' ? 'paragraph' : 'quote')}
        className={cn('rounded p-1.5 hover:bg-white/10', activeType === 'quote' && 'text-[#FFC017]')}
      >
        <Quote className="h-4 w-4" />
      </button>
      <button
        type="button"
        aria-label="Drop cap"
        onClick={onToggleDropCap}
        className={cn('rounded p-1.5 hover:bg-white/10', isDropCap && 'text-[#FFC017]')}
      >
        <Type className="h-4 w-4" />
      </button>

      {showLinkInput ? (
        <div className="ml-2 flex items-center gap-1">
          <input
            type="url"
            value={linkUrl}
            onChange={(e) => setLinkUrl(e.target.value)}
            placeholder="https://..."
            className="w-40 rounded bg-[#121212] px-2 py-1 text-xs focus:outline-none"
          />
          <button
            type="button"
            onClick={applyLink}
            className="rounded bg-[#1A8917] px-2 py-1 text-xs text-white"
          >
            Apply
          </button>
        </div>
      ) : null}
    </div>
  );
}

