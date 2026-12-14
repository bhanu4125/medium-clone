'use client';

import { cn } from '@/lib/cn';

export interface SkeletonProps {
  className?: string;
  rounded?: 'sm' | 'md' | 'full';
}

const ROUNDED_MAP = {
  sm: 'rounded',
  md: 'rounded-lg',
  full: 'rounded-full',
};

export function Skeleton({ className, rounded = 'md' }: SkeletonProps) {
  return (
    <div
      aria-hidden="true"
      className={cn(
        'animate-pulse bg-[var(--bg-subtle)]',
        ROUNDED_MAP[rounded],
        className,
      )}
    />
  );
}

