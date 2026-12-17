'use client';

import { cn } from '@/lib/cn';

export type ReaderFontSize = 'sm' | 'md' | 'lg';

interface ReaderFontSizeToggleProps {
  value: ReaderFontSize;
  onChange: (size: ReaderFontSize) => void;
}

const SIZES: ReaderFontSize[] = ['sm', 'md', 'lg'];

export function ReaderFontSizeToggle({ value, onChange }: ReaderFontSizeToggleProps) {
  return (
    <div
      role="group"
      aria-label="Reader font size"
      className="inline-flex items-center gap-1 rounded-full border border-[var(--border-hairline)] bg-[var(--bg-elevated)] p-0.5 text-[11px]"
    >
      {SIZES.map((size) => (
        <button
          key={size}
          type="button"
          aria-pressed={value === size}
          onClick={() => onChange(size)}
          className={cn(
            'rounded-full px-2 py-0.5 uppercase',
            value === size
              ? 'bg-[var(--text-primary)] text-[var(--bg-primary)] font-semibold'
              : 'text-[var(--text-secondary)]',
          )}
        >
          {size}
        </button>
      ))}
    </div>
  );
}
