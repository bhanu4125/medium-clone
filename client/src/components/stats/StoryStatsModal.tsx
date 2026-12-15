'use client';

import { Modal } from '@/components/ui';

interface StoryStatsModalProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  views: number;
  reads: number;
}

export function StoryStatsModal({
  isOpen,
  onClose,
  title,
  views,
  reads,
}: StoryStatsModalProps) {
  const ratio = views > 0 ? ((reads / views) * 100).toFixed(1) : '0.0';

  return (
    <Modal isOpen={isOpen} onClose={onClose} title={title} description="Story performance summary">
      <div className="grid grid-cols-3 gap-3 text-center">
        <div className="rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-primary)] p-3">
          <p className="text-xs text-[var(--text-secondary)]">Views</p>
          <p className="mt-1 font-serif text-xl font-bold">{views.toLocaleString()}</p>
        </div>
        <div className="rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-primary)] p-3">
          <p className="text-xs text-[var(--text-secondary)]">Reads</p>
          <p className="mt-1 font-serif text-xl font-bold">{reads.toLocaleString()}</p>
        </div>
        <div className="rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-primary)] p-3">
          <p className="text-xs text-[var(--text-secondary)]">Ratio</p>
          <p className="mt-1 font-serif text-xl font-bold text-[#FFC017]">{ratio}%</p>
        </div>
      </div>
    </Modal>
  );
}
