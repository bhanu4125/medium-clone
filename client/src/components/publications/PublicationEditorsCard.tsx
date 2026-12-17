'use client';

import Link from 'next/link';
import { Avatar } from '@/components/ui';

export interface PublicationEditor {
  id: string;
  name: string;
  username: string;
  role: 'EDITOR' | 'WRITER';
}

interface PublicationEditorsCardProps {
  editors: PublicationEditor[];
}

export function PublicationEditorsCard({ editors }: PublicationEditorsCardProps) {
  return (
    <aside className="rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-elevated)] p-4">
      <h3 className="text-xs font-semibold uppercase tracking-wider text-[var(--text-muted)]">
        Editorial Team
      </h3>
      <div className="mt-3 space-y-2.5">
        {editors.map((editor) => (
          <Link
            key={editor.id}
            href={`/@${editor.username}`}
            className="flex items-center justify-between gap-2 rounded-lg p-1.5 hover:bg-[var(--bg-hover)]"
          >
            <div className="flex items-center gap-2">
              <Avatar src={null} name={editor.name} size="sm" />
              <span className="text-sm font-medium">{editor.name}</span>
            </div>
            <span className="text-[10px] uppercase text-[var(--text-muted)]">{editor.role}</span>
          </Link>
        ))}
      </div>
    </aside>
  );
}
