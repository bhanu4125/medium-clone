'use client';

import { Bookmark } from 'lucide-react';

interface ReadingListBadgeProps {
  count: number;
}

export function ReadingListBadge({ count }: ReadingListBadgeProps) {
  return (
    <span className="inline-flex items-center gap-1 text-xs text-[var(--text-secondary)]">
      <Bookmark className="h-3.5 w-3.5" aria-hidden="true" />
      <span>
        {count} {count === 1 ? 'story' : 'stories'}
      </span>
    </span>
  );
}
