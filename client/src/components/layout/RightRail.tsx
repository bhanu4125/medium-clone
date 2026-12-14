'use client';

import Link from 'next/link';
import { RecommendedTopics } from './RecommendedTopics';
import { StaffPicksWidget } from './StaffPicksWidget';
import { WhoToFollow } from './WhoToFollow';
import { WriterStarterCard } from './WriterStarterCard';

const FOOTER_LINKS = [
  'Help',
  'Status',
  'About',
  'Careers',
  'Press',
  'Blog',
  'Privacy',
  'Rules',
  'Terms',
  'Text to speech',
];

export function RightRail() {
  return (
    <aside
      aria-label="Discovery sidebar"
      className="w-full shrink-0 space-y-8 border-l-0 border-[var(--border-hairline)] pt-4 lg:w-[340px] lg:border-l lg:pl-8"
    >
      <WriterStarterCard />
      <StaffPicksWidget />
      <RecommendedTopics />
      <WhoToFollow />

      <footer className="flex flex-wrap gap-x-3 gap-y-1.5 border-t border-[var(--border-hairline)] pt-4 text-[11px] text-[var(--text-muted)]">
        {FOOTER_LINKS.map((label) => (
          <Link
            key={label}
            href="#"
            className="transition-colors hover:text-[var(--text-secondary)]"
          >
            {label}
          </Link>
        ))}
      </footer>
    </aside>
  );
}

