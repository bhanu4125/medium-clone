'use client';

import Link from 'next/link';
import { getArticleUrl } from '@/lib/urlHelpers';

interface NextStoryCardProps {
  title: string;
  slug: string;
  authorName: string;
  readingTimeMins: number;
}

export function NextStoryCard({
  title,
  slug,
  authorName,
  readingTimeMins,
}: NextStoryCardProps) {
  return (
    <Link
      href={getArticleUrl(slug)}
      className="block rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-elevated)] p-5 transition-colors hover:border-[var(--border-strong)]"
    >
      <p className="text-[11px] uppercase tracking-wider text-[var(--text-muted)]">Up next</p>
      <h3 className="mt-1.5 font-serif text-lg font-bold text-[var(--text-primary)]">{title}</h3>
      <p className="mt-2 text-xs text-[var(--text-secondary)]">
        {authorName} · {readingTimeMins} min read
      </p>
    </Link>
  );
}
