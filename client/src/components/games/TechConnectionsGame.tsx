'use client';

import { useState } from 'react';
import { Button } from '@/components/ui';
import { cn } from '@/lib/cn';

interface ConnectionGroup {
  category: string;
  words: string[];
  colorClass: string;
}

const GROUPS: ConnectionGroup[] = [
  {
    category: 'HTTP Status Codes',
    words: ['OK', 'CREATED', 'FORBIDDEN', 'NOT FOUND'],
    colorClass: 'bg-emerald-900/50 border-emerald-500/40 text-emerald-200',
  },
  {
    category: 'TypeScript Primitives',
    words: ['STRING', 'BOOLEAN', 'NUMBER', 'SYMBOL'],
    colorClass: 'bg-amber-900/50 border-amber-500/40 text-amber-200',
  },
  {
    category: 'Editorial Terms',
    words: ['SERIF', 'BYLINE', 'EXCERPT', 'KERNING'],
    colorClass: 'bg-sky-900/50 border-sky-500/40 text-sky-200',
  },
  {
    category: 'Database Concepts',
    words: ['INDEX', 'SCHEMA', 'MIGRATION', 'TRANSACTION'],
    colorClass: 'bg-purple-900/50 border-purple-500/40 text-purple-200',
  },
];

const INITIAL_GRID_WORDS = GROUPS.flatMap((g) => g.words).sort();

interface TechConnectionsGameProps {
  onComplete: (score: number, won: boolean) => void;
}

export function TechConnectionsGame({ onComplete }: TechConnectionsGameProps) {
  const [selected, setSelected] = useState<string[]>([]);
  const [solvedCategories, setSolvedCategories] = useState<string[]>([]);
  const [mistakes, setMistakes] = useState(0);
  const [feedback, setFeedback] = useState<string | null>(null);

  const solvedWords = new Set(
    GROUPS.filter((g) => solvedCategories.includes(g.category)).flatMap((g) => g.words),
  );
  const remainingWords = INITIAL_GRID_WORDS.filter((w) => !solvedWords.has(w));

  const toggleWord = (word: string) => {
    setFeedback(null);
    setSelected((prev) => {
      if (prev.includes(word)) return prev.filter((w) => w !== word);
      if (prev.length >= 4) return prev;
      return [...prev, word];
    });
  };

  const handleSubmit = () => {
    if (selected.length !== 4) return;
    const match = GROUPS.find((g) =>
      selected.every((word) => g.words.includes(word)),
    );

    if (match) {
      const nextSolved = [...solvedCategories, match.category];
      setSolvedCategories(nextSolved);
      setSelected([]);
      setFeedback(`Solved: ${match.category}!`);
      if (nextSolved.length === GROUPS.length) {
        onComplete(Math.max(100, 400 - mistakes * 50), true);
      }
    } else {
      const nextMistakes = mistakes + 1;
      setMistakes(nextMistakes);
      setSelected([]);
      setFeedback('Not quite a group. Try another combination.');
      if (nextMistakes >= 4) {
        onComplete(100, false);
      }
    }
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between text-xs text-[var(--text-secondary)]">
        <span>Find 4 groups of 4 related terms</span>
        <span>Mistakes: {mistakes} / 4</span>
      </div>

      <div className="space-y-2">
        {GROUPS.filter((g) => solvedCategories.includes(g.category)).map((group) => (
          <div
            key={group.category}
            className={cn('rounded-lg border px-3 py-2 text-center', group.colorClass)}
          >
            <p className="text-xs font-bold uppercase tracking-wider">{group.category}</p>
            <p className="mt-0.5 text-xs">{group.words.join(', ')}</p>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-4 gap-2">
        {remainingWords.map((word) => {
          const isSelected = selected.includes(word);
          return (
            <button
              key={word}
              type="button"
              onClick={() => toggleWord(word)}
              className={cn(
                'rounded-lg border px-2 py-3 text-[11px] font-semibold transition-colors',
                isSelected
                  ? 'border-[#FFC017] bg-[#FFC017] text-[#121212]'
                  : 'border-[var(--border-hairline)] bg-[var(--bg-primary)] text-[var(--text-primary)] hover:bg-[var(--bg-hover)]',
              )}
            >
              {word}
            </button>
          );
        })}
      </div>

      {feedback ? (
        <p className="text-center text-xs text-[#FFC017]">{feedback}</p>
      ) : null}

      <div className="flex justify-end gap-2">
        <Button variant="secondary" size="sm" onClick={() => setSelected([])}>
          Deselect
        </Button>
        <Button
          variant="primary"
          size="sm"
          disabled={selected.length !== 4}
          onClick={handleSubmit}
        >
          Submit group
        </Button>
      </div>
    </div>
  );
}

