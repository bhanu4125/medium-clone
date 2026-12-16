'use client';

import { Sparkles } from 'lucide-react';

interface MemberStarBadgeProps {
  label?: string;
}

export function MemberStarBadge({ label = 'Member-only story' }: MemberStarBadgeProps) {
  return (
    <span title={label} className="inline-flex items-center">
      <Sparkles className="h-3.5 w-3.5 fill-[#FFC017] text-[#FFC017]" aria-label={label} />
    </span>
  );
}
