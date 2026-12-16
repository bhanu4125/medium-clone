'use client';

import { Check } from 'lucide-react';

interface BenefitChecklistProps {
  items: string[];
  accentGold?: boolean;
}

export function BenefitChecklist({ items, accentGold = false }: BenefitChecklistProps) {
  return (
    <ul className="space-y-2.5 text-sm text-[var(--text-secondary)]">
      {items.map((item) => (
        <li key={item} className="flex items-center gap-2">
          <Check
            className={`h-4 w-4 shrink-0 ${accentGold ? 'text-[#FFC017]' : 'text-[#1A8917]'}`}
            aria-hidden="true"
          />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}
