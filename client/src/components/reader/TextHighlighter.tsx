'use client';

import { Highlighter, MessageSquarePlus, Share2 } from 'lucide-react';
import { buildQuoteCardSvg } from '@/lib/quoteCard';
import { useToastStore } from '@/stores/useToastStore';

interface TextHighlighterProps {
  selectedText: string;
  authorName: string;
  storyTitle: string;
  onHighlight: (quote: string, note?: string) => void;
  onOpenMarginNotes: () => void;
}

export function TextHighlighter({
  selectedText,
  authorName,
  storyTitle,
  onHighlight,
  onOpenMarginNotes,
}: TextHighlighterProps) {
  const pushToast = useToastStore((s) => s.pushToast);

  if (!selectedText.trim()) {
    return null;
  }

  const handleShareCard = async () => {
    const svg = buildQuoteCardSvg(selectedText, authorName, storyTitle);
    await navigator.clipboard?.writeText(svg);
    pushToast('Editorial quote card SVG copied!', 'success');
  };

  return (
    <div
      role="toolbar"
      aria-label="Highlight selection actions"
      className="inline-flex items-center gap-1 rounded-lg border border-[var(--border-hairline)] bg-[#191919] px-2 py-1.5 text-xs text-[#E6E6E6] shadow-2xl"
    >
      <button
        type="button"
        onClick={() => onHighlight(selectedText)}
        className="inline-flex items-center gap-1.5 rounded px-2 py-1 hover:bg-white/10"
      >
        <Highlighter className="h-3.5 w-3.5 text-[#FFC017]" />
        <span>Highlight</span>
      </button>
      <button
        type="button"
        onClick={() => {
          onHighlight(selectedText, 'Margin note');
          onOpenMarginNotes();
        }}
        className="inline-flex items-center gap-1.5 rounded px-2 py-1 hover:bg-white/10"
      >
        <MessageSquarePlus className="h-3.5 w-3.5" />
        <span>Add Margin Note</span>
      </button>
      <button
        type="button"
        onClick={() => void handleShareCard()}
        className="inline-flex items-center gap-1.5 rounded px-2 py-1 hover:bg-white/10"
      >
        <Share2 className="h-3.5 w-3.5" />
        <span>Share Quote Card</span>
      </button>
    </div>
  );
}
