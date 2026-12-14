'use client';

import { AnimatePresence, motion } from 'framer-motion';
import { Sparkles, Trash2, X } from 'lucide-react';

export interface MarginHighlightItem {
  id: string;
  quote: string;
  note: string | null;
  color: 'YELLOW' | 'GREEN' | 'PINK';
}

interface MarginNotesDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  highlights: MarginHighlightItem[];
  topHighlightQuote?: string | null;
  onDeleteHighlight: (id: string) => void;
}

const COLOR_BORDER_MAP = {
  YELLOW: 'border-l-[#FFC017]',
  GREEN: 'border-l-[#1A8917]',
  PINK: 'border-l-pink-400',
};

export function MarginNotesDrawer({
  isOpen,
  onClose,
  highlights,
  topHighlightQuote,
  onDeleteHighlight,
}: MarginNotesDrawerProps) {
  return (
    <AnimatePresence>
      {isOpen ? (
        <div className="fixed inset-0 z-50 flex justify-end" role="dialog" aria-label="Margin notes">
          <div onClick={onClose} className="fixed inset-0 bg-black/50" />
          <motion.aside
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', stiffness: 360, damping: 34 }}
            className="relative z-10 flex h-full w-full max-w-md flex-col border-l border-[var(--border-hairline)] bg-[var(--bg-elevated)] p-6 shadow-2xl"
          >
            <div className="flex items-center justify-between border-b border-[var(--border-hairline)] pb-4">
              <h2 className="font-serif text-xl font-bold">Highlights &amp; Margin Notes</h2>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close margin notes"
                className="rounded-full p-1 text-[var(--text-secondary)] hover:bg-[var(--bg-hover)]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {topHighlightQuote ? (
              <div className="mt-4 rounded-lg border border-[#FFC017]/30 bg-[#FFC017]/10 p-3">
                <p className="flex items-center gap-1.5 text-xs font-semibold text-[#FFC017]">
                  <Sparkles className="h-3.5 w-3.5" /> Top Highlight
                </p>
                <p className="mt-1 font-serif text-sm italic text-[var(--text-primary)]">
                  &ldquo;{topHighlightQuote}&rdquo;
                </p>
              </div>
            ) : null}

            <div className="mt-4 flex-1 space-y-3 overflow-y-auto">
              {highlights.length === 0 ? (
                <p className="text-sm text-[var(--text-secondary)]">
                  Select any sentence in the story to highlight or add a margin note.
                </p>
              ) : (
                highlights.map((h) => (
                  <div
                    key={h.id}
                    className={`rounded-lg border border-[var(--border-hairline)] border-l-4 bg-[var(--bg-primary)] p-3 ${COLOR_BORDER_MAP[h.color]}`}
                  >
                    <p className="font-serif text-sm text-[var(--text-primary)]">
                      &ldquo;{h.quote}&rdquo;
                    </p>
                    {h.note ? (
                      <p className="mt-2 text-xs text-[var(--text-secondary)]">{h.note}</p>
                    ) : null}
                    <button
                      type="button"
                      onClick={() => onDeleteHighlight(h.id)}
                      aria-label="Delete highlight"
                      className="mt-2 inline-flex items-center gap-1 text-[11px] text-red-400 hover:underline"
                    >
                      <Trash2 className="h-3 w-3" /> Remove
                    </button>
                  </div>
                ))
              )}
            </div>
          </motion.aside>
        </div>
      ) : null}
    </AnimatePresence>
  );
}
