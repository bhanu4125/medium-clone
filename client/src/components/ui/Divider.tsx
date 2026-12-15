'use client';

import { cn } from '@/lib/cn';

interface DividerProps {
  editorial?: boolean;
  className?: string;
}

export function Divider({ editorial = false, className }: DividerProps) {
  if (editorial) {
    return (
      <div
        role="separator"
        aria-orientation="horizontal"
        className={cn('py-6 text-center tracking-[0.6em] text-[var(--text-secondary)]', className)}
      >
        · · ·
      </div>
    );
  }

  return (
    <hr
      className={cn('my-4 border-0 border-t border-[var(--border-hairline)]', className)}
    />
  );
}
