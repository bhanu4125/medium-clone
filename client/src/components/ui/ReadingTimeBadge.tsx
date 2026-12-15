'use client';

import { Clock } from 'lucide-react';
import { cn } from '@/lib/cn';

interface ReadingTimeBadgeProps {
  minutes: number;
  className?: string;
}

export function ReadingTimeBadge({ minutes, className }: ReadingTimeBadgeProps) {
  const safeMins = Math.max(1, Math.round(minutes));
  return (
    <span
      className={cn(
        'inline-flex items-center gap-1 text-xs text-[var(--text-secondary)]',
        className,
      )}
    >
      <Clock className="h-3 w-3" aria-hidden="true" />
      <span>{safeMins} min read</span>
    </span>
  );
}
