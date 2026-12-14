'use client';

import { Pause, Play, RotateCcw, RotateCw, X } from 'lucide-react';
import { useSpeechNarrator, type PlaybackRate } from '@/hooks/useSpeechNarrator';

interface AudioPlayerProps {
  title: string;
  paragraphs: string[];
  isOpen: boolean;
  onClose: () => void;
}

const RATES: PlaybackRate[] = [1, 1.25, 1.5, 2];

export function AudioPlayer({ title, paragraphs, isOpen, onClose }: AudioPlayerProps) {
  const { isPlaying, activeIndex, rate, setRate, togglePlay, skipStep, stop } =
    useSpeechNarrator(paragraphs);

  if (!isOpen) {
    return null;
  }

  const cycleRate = () => {
    const idx = RATES.indexOf(rate);
    setRate(RATES[(idx + 1) % RATES.length]!);
  };

  return (
    <div
      role="region"
      aria-label="Audio article player"
      className="fixed bottom-4 left-1/2 z-40 flex w-[92%] max-w-lg -translate-x-1/2 items-center justify-between gap-3 rounded-full border border-[var(--border-hairline)] bg-[var(--bg-elevated)] px-5 py-2.5 shadow-2xl"
    >
      <div className="min-w-0 flex-1">
        <p className="truncate text-xs font-semibold text-[var(--text-primary)]">{title}</p>
        <p className="text-[11px] text-[var(--text-secondary)]">
          Paragraph {activeIndex + 1} of {Math.max(1, paragraphs.length)}
        </p>
      </div>

      <div className="flex items-center gap-2">
        <button
          type="button"
          onClick={() => skipStep(-1)}
          aria-label="Skip back 15 seconds"
          className="rounded-full p-1.5 text-[var(--text-secondary)] hover:bg-[var(--bg-hover)]"
        >
          <RotateCcw className="h-4 w-4" />
        </button>

        <button
          type="button"
          onClick={togglePlay}
          aria-label={isPlaying ? 'Pause narration' : 'Play narration'}
          className="flex h-8 w-8 items-center justify-center rounded-full bg-[#1A8917] text-white"
        >
          {isPlaying ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4 ml-0.5" />}
        </button>

        <button
          type="button"
          onClick={() => skipStep(1)}
          aria-label="Skip forward 15 seconds"
          className="rounded-full p-1.5 text-[var(--text-secondary)] hover:bg-[var(--bg-hover)]"
        >
          <RotateCw className="h-4 w-4" />
        </button>

        <button
          type="button"
          onClick={cycleRate}
          aria-label="Playback speed"
          className="rounded-full border border-[var(--border-hairline)] px-2 py-0.5 text-xs font-medium"
        >
          {rate}x
        </button>

        <button
          type="button"
          onClick={() => {
            stop();
            onClose();
          }}
          aria-label="Close audio player"
          className="rounded-full p-1 text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
        >
          <X className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
}

