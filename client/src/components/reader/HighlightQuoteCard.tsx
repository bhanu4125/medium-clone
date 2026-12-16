'use client';

interface HighlightQuoteCardProps {
  quote: string;
  note?: string | null;
}

export function HighlightQuoteCard({ quote, note }: HighlightQuoteCardProps) {
  return (
    <figure className="rounded-xl border border-[var(--border-hairline)] border-l-4 border-l-[#FFC017] bg-[var(--bg-elevated)] p-4">
      <blockquote className="font-serif text-base italic leading-relaxed text-[var(--text-primary)]">
        &ldquo;{quote}&rdquo;
      </blockquote>
      {note ? (
        <figcaption className="mt-2 text-xs text-[var(--text-secondary)]">{note}</figcaption>
      ) : null}
    </figure>
  );
}
