'use client';

import Link from 'next/link';

interface ArticleTagItem {
  id: string;
  name: string;
  slug: string;
}

interface ArticleTagsRowProps {
  tags: ArticleTagItem[];
}

export function ArticleTagsRow({ tags }: ArticleTagsRowProps) {
  if (tags.length === 0) return null;

  return (
    <div className="my-6 flex flex-wrap gap-2" aria-label="Story topics">
      {tags.map((tag) => (
        <Link
          key={tag.id}
          href={`/?topic=${encodeURIComponent(tag.slug)}`}
          className="rounded-full border border-[var(--border-hairline)] bg-[var(--bg-elevated)] px-3.5 py-1.5 text-xs text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
        >
          {tag.name}
        </Link>
      ))}
    </div>
  );
}
