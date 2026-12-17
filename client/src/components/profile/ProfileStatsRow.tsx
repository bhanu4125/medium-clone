'use client';

import { formatCompactNumber } from '@/lib/numberFormatters';

interface ProfileStatsRowProps {
  followers: number;
  following: number;
  stories: number;
}

export function ProfileStatsRow({
  followers,
  following,
  stories,
}: ProfileStatsRowProps) {
  return (
    <div className="flex items-center gap-4 text-xs text-[var(--text-secondary)]">
      <span>
        <strong className="font-semibold text-[var(--text-primary)]">
          {formatCompactNumber(followers)}
        </strong>{' '}
        Followers
      </span>
      <span>
        <strong className="font-semibold text-[var(--text-primary)]">
          {formatCompactNumber(following)}
        </strong>{' '}
        Following
      </span>
      <span>
        <strong className="font-semibold text-[var(--text-primary)]">{stories}</strong> Stories
      </span>
    </div>
  );
}
