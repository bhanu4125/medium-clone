'use client';

import type { SaveStatus } from '@/stores/useEditorStore';

interface EditorSaveBadgeProps {
  status: SaveStatus;
  isOnline?: boolean;
}

export function EditorSaveBadge({ status, isOnline = true }: EditorSaveBadgeProps) {
  const label = !isOnline
    ? 'Offline'
    : status === 'saving'
      ? 'Saving...'
      : status === 'saved'
        ? 'Saved'
        : status === 'error'
          ? 'Save failed'
          : 'Draft';

  return (
    <span className="rounded-full border border-[var(--border-hairline)] bg-[var(--bg-elevated)] px-2.5 py-0.5 text-[11px] text-[var(--text-secondary)]">
      {label}
    </span>
  );
}
