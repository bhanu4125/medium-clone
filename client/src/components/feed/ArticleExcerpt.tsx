'use client';

import { truncateText } from '@/lib/truncate';

interface ArticleExcerptProps {
  text: string | null | undefined;
  maxLength?: number;
}

export function ArticleExcerpt({ text, maxLength = 140 }: ArticleExcerptProps) {
  if (!text?.trim()) return null;
  return (
    <p className="mt-1.5 line-clamp-2 text-sm leading-relaxed text-[var(--text-secondary)]">
      {truncateText(text, maxLength)}
    </p>
  );
}
