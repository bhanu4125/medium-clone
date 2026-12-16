'use client';

import { X } from 'lucide-react';

interface ChipProps {
  label: string;
  onRemove?: () => void;
}

export function Chip({ label, onRemove }: ChipProps) {
  return (
    <span className="inline-flex items-center gap-1 rounded-full border border-[var(--border-hairline)] bg-[var(--bg-subtle)] px-2.5 py-0.5 text-xs text-[var(--text-primary)]">
      <span>{label}</span>
      {onRemove ? (
        <button
          type="button"
          onClick={onRemove}
          aria-label={`Remove ${label}`}
          className="rounded-full p-0.5 text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
        >
          <X className="h-3 w-3" />
        </button>
      ) : null}
    </span>
  );
}
