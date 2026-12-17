'use client';

import { Button } from '@/components/ui';

interface GameScoreSummaryProps {
  score: number;
  streak: number;
  won: boolean;
  onPlayAgain: () => void;
}

export function GameScoreSummary({
  score,
  streak,
  won,
  onPlayAgain,
}: GameScoreSummaryProps) {
  return (
    <div className="rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-primary)] p-6 text-center">
      <p className="text-xs uppercase tracking-wider text-[var(--text-secondary)]">
        {won ? 'Victory' : 'Round Complete'}
      </p>
      <p className="mt-2 font-serif text-4xl font-bold text-[#FFC017]">{score} pts</p>
      <p className="mt-1 text-xs text-[var(--text-secondary)]">Streak: {streak}</p>
      <Button variant="secondary" size="sm" className="mt-4" onClick={onPlayAgain}>
        Play again
      </Button>
    </div>
  );
}
