'use client';

import { useState } from 'react';
import { Button } from '@/components/ui';
import { cn } from '@/lib/cn';

interface TriviaQuestion {
  prompt: string;
  options: string[];
  correctIndex: number;
}

const QUESTIONS: TriviaQuestion[] = [
  {
    prompt: 'Who coined the term "literate programming" in 1984?',
    options: ['Donald Knuth', 'Alan Kay', 'Grace Hopper', 'Niklaus Wirth'],
    correctIndex: 0,
  },
  {
    prompt: 'Which HTTP status code indicates a resource conflict?',
    options: ['401', '403', '409', '422'],
    correctIndex: 2,
  },
  {
    prompt: 'In typography, what is the space between two specific characters called?',
    options: ['Leading', 'Kerning', 'Tracking', 'Baseline'],
    correctIndex: 1,
  },
];

interface CSLiteratureTriviaProps {
  onComplete: (score: number, won: boolean) => void;
}

export function CSLiteratureTrivia({ onComplete }: CSLiteratureTriviaProps) {
  const [index, setIndex] = useState(0);
  const [correctCount, setCorrectCount] = useState(0);
  const [selectedIdx, setSelectedIdx] = useState<number | null>(null);

  const current = QUESTIONS[index]!;

  const handleAnswer = (optionIndex: number) => {
    if (selectedIdx !== null) return;
    setSelectedIdx(optionIndex);
    const isCorrect = optionIndex === current.correctIndex;
    const nextCorrect = isCorrect ? correctCount + 1 : correctCount;
    setCorrectCount(nextCorrect);

    setTimeout(() => {
      if (index + 1 < QUESTIONS.length) {
        setIndex((i) => i + 1);
        setSelectedIdx(null);
      } else {
        onComplete(nextCorrect * 150, nextCorrect >= 2);
      }
    }, 500);
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between text-xs text-[var(--text-secondary)]">
        <span>
          Question {index + 1} of {QUESTIONS.length}
        </span>
        <span>Score: {correctCount * 150}</span>
      </div>

      <h3 className="font-serif text-lg font-bold text-[var(--text-primary)]">
        {current.prompt}
      </h3>

      <div className="space-y-2">
        {current.options.map((option, idx) => {
          const isPicked = selectedIdx === idx;
          const isCorrect = idx === current.correctIndex;
          return (
            <Button
              key={option}
              variant="secondary"
              onClick={() => handleAnswer(idx)}
              className={cn(
                'w-full justify-start rounded-lg px-4 py-2.5 text-left',
                selectedIdx !== null && isCorrect && 'border-[#1A8917] bg-[#1A8917]/20',
                selectedIdx !== null && isPicked && !isCorrect && 'border-red-500 bg-red-500/20',
              )}
            >
              {option}
            </Button>
          );
        })}
      </div>
    </div>
  );
}

