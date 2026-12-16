'use client';

import Link from 'next/link';

interface PublicationBylineProps {
  publicationName?: string | null;
  publicationSlug?: string | null;
  authorName: string;
  authorUsername: string;
}

export function PublicationByline({
  publicationName,
  publicationSlug,
  authorName,
  authorUsername,
}: PublicationBylineProps) {
  return (
    <span className="inline-flex flex-wrap items-center gap-1 text-xs text-[var(--text-secondary)]">
      {publicationName && publicationSlug ? (
        <>
          <span>In</span>
          <Link href={`/pub/${publicationSlug}`} className="font-medium text-[var(--text-primary)] hover:underline">
            {publicationName}
          </Link>
          <span>by</span>
        </>
      ) : null}
      <Link href={`/@${authorUsername}`} className="font-medium text-[var(--text-primary)] hover:underline">
        {authorName}
      </Link>
    </span>
  );
}
