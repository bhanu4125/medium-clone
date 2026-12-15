'use client';

import { BadgeCheck } from 'lucide-react';
import { cn } from '@/lib/cn';

interface VerifiedBadgeProps {
  label?: string;
  className?: string;
}

export function VerifiedBadge({ label = 'Verified author', className }: VerifiedBadgeProps) {
  return (
    <span title={label} className={cn('inline-flex items-center', className)}>
      <BadgeCheck className="h-3.5 w-3.5 text-sky-400" aria-label={label} />
    </span>
  );
}
