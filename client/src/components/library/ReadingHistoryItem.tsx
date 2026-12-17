'use client';

import Link from 'next/link';
import { formatRelativeDate } from '@/lib/formatters';
import { getArticleUrl } from '@/lib/urlHelpers';

interface ReadingHistoryItemProps {
  title: string;
  slug: string;
  authorName: string;
  readAt: string;
}

export function ReadingHistoryItem({
  title,
  slug,
  authorName,
  readAt,
}: ReadingHistoryItemProps) {
  return (
    <div className="flex items-center justify-between gap-4 border-b border-[var(--border-hairline)] py-4">
      <div>
        <Link href={getArticleUrl(slug)} className="font-serif text-base font-bold hover:underline">
          {title}
        </Link>
        <p className="mt-0.5 text-xs text-[var(--text-secondary)]">{authorName}</p>
      </div>
      <span className="shrink-0 text-xs text-[var(--text-muted)]">
        {formatRelativeDate(readAt)}
      </span>
    </div>
  );
}
