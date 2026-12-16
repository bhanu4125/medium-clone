'use client';

import type { ReactNode } from 'react';
import { cn } from '@/lib/cn';

interface CardProps {
  children: ReactNode;
  className?: string;
}

export function Card({ children, className }: CardProps) {
  return (
    <div
      className={cn(
        'rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-elevated)] p-5',
        className,
      )}
    >
      {children}
    </div>
  );
}
