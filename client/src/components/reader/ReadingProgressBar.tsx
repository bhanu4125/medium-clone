'use client';

import { useReadingProgress } from '@/hooks/useReadingProgress';

export function ReadingProgressBar() {
  const progress = useReadingProgress();

  return (
    <div
      role="progressbar"
      aria-label="Reading progress"
      aria-valuenow={progress}
      aria-valuemin={0}
      aria-valuemax={100}
      className="fixed left-0 right-0 top-0 z-50 h-[2px] bg-transparent"
    >
      <div
        style={{ width: `${progress}%` }}
        className="h-full bg-[#FFC017] transition-[width] duration-100"
      />
    </div>
  );
}

