'use client';

import { cn } from '@/lib/cn';

interface TagPillProps {
  label: string;
  active?: boolean;
  onClick?: () => void;
  className?: string;
}

export function TagPill({ label, active = false, onClick, className }: TagPillProps) {
  return (
    <button
      type="button"
      aria-pressed={active}
      onClick={onClick}
      className={cn(
        'inline-flex items-center rounded-full px-3.5 py-1.5 text-xs transition-colors',
        active
          ? 'bg-[var(--text-primary)] text-[var(--bg-primary)] font-medium'
          : 'border border-[var(--border-hairline)] bg-[var(--bg-elevated)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]',
        className,
      )}
    >
      {label}
    </button>
  );
}
