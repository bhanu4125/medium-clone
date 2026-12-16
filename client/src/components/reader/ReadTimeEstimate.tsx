'use client';

import { formatEditorialDate } from '@/lib/dateFormatters';

interface ReadTimeEstimateProps {
  minutes: number;
  publishedAt?: string | null;
}

export function ReadTimeEstimate({ minutes, publishedAt }: ReadTimeEstimateProps) {
  const dateText = publishedAt ? formatEditorialDate(publishedAt) : null;
  return (
    <span className="text-xs text-[var(--text-secondary)]">
      {Math.max(1, minutes)} min read{dateText ? ` · ${dateText}` : ''}
    </span>
  );
}
