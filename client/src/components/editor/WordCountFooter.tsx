'use client';

interface WordCountFooterProps {
  wordCount: number;
  blockCount: number;
}

export function WordCountFooter({ wordCount, blockCount }: WordCountFooterProps) {
  const readTime = Math.max(1, Math.ceil(wordCount / 225));
  return (
    <footer className="mt-10 flex items-center justify-between border-t border-[var(--border-hairline)] pt-4 text-xs text-[var(--text-muted)]">
      <span>{blockCount} blocks</span>
      <span>
        {wordCount} words · {readTime} min read
      </span>
    </footer>
  );
}
