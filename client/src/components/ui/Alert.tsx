'use client';

import type { ReactNode } from 'react';
import { cn } from '@/lib/cn';

type AlertTone = 'info' | 'success' | 'warning' | 'error';

interface AlertProps {
  tone?: AlertTone;
  children: ReactNode;
  className?: string;
}

const TONE_CLASSES: Record<AlertTone, string> = {
  info: 'border-[var(--border-hairline)] bg-[var(--bg-elevated)] text-[var(--text-primary)]',
  success: 'border-[#1A8917]/40 bg-[#1A8917]/10 text-[var(--text-primary)]',
  warning: 'border-[#FFC017]/40 bg-[#FFC017]/10 text-[#FFC017]',
  error: 'border-red-500/40 bg-red-500/10 text-red-300',
};

export function Alert({ tone = 'info', children, className }: AlertProps) {
  return (
    <div
      role="alert"
      className={cn('rounded-lg border px-4 py-3 text-xs', TONE_CLASSES[tone], className)}
    >
      {children}
    </div>
  );
}
