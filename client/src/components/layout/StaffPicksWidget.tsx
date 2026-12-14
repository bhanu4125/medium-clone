'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { BadgeCheck } from 'lucide-react';
import { Avatar } from '@/components/ui';
import { apiRequest } from '@/lib/api';
import { formatRelativeDate } from '@/lib/formatters';
import type { StaffPickItem } from '@/types/feed';

const FALLBACK_PICKS: StaffPickItem[] = [
  {
    id: 'pick-1',
    title: 'What Should Programmers Do While the AI Writes Code?',
    slug: 'what-should-programmers-do-while-ai-writes-code',
    publishedAt: new Date(Date.now() - 1000 * 60 * 60 * 24 * 6).toISOString(),
    author: {
      id: 'a1',
      name: 'Elena Rostova',
      username: 'elenarostova',
      avatarUrl: null,
      isVerified: true,
    },
    publication: {
      id: 'p1',
      name: 'The Craft of Software',
      slug: 'the-craft-of-software',
      avatarUrl: null,
    },
  },
  {
    id: 'pick-2',
    title: '6 technical skills every data engineer should have',
    slug: '6-technical-skills-every-data-engineer-should-have',
    publishedAt: new Date(Date.now() - 1000 * 60 * 60 * 24 * 5).toISOString(),
    author: {
      id: 'a2',
      name: 'Marcus Vance',
      username: 'marcusvance',
      avatarUrl: null,
      isVerified: true,
    },
    publication: null,
  },
];

export function StaffPicksWidget() {
  const [picks, setPicks] = useState<StaffPickItem[]>(FALLBACK_PICKS);

  useEffect(() => {
    let active = true;
    apiRequest<{ items: StaffPickItem[] }>('/articles/staff-picks?limit=3')
      .then((res) => {
        if (active && res.items.length > 0) {
          setPicks(res.items);
        }
      })
      .catch(() => {
        // Keep fallback picks when API is offline
      });
    return () => {
      active = false;
    };
  }, []);

  return (
    <section aria-label="Staff Picks">
      <h3 className="text-sm font-semibold text-[var(--text-primary)]">Staff Picks</h3>
      <div className="mt-4 space-y-4">
        {picks.map((pick) => (
          <div key={pick.id}>
            <div className="flex items-center gap-1.5 text-xs text-[var(--text-secondary)]">
              <Avatar
                src={pick.publication?.avatarUrl ?? pick.author.avatarUrl}
                name={pick.publication?.name ?? pick.author.name}
                size="xs"
                shape={pick.publication ? 'rounded' : 'circle'}
              />
              {pick.publication ? (
                <span>
                  In <strong className="font-medium text-[var(--text-primary)]">{pick.publication.name}</strong> by{' '}
                </span>
              ) : null}
              <span className="font-medium text-[var(--text-primary)]">{pick.author.name}</span>
              {pick.author.isVerified ? (
                <BadgeCheck className="h-3.5 w-3.5 text-sky-400" aria-label="Verified" />
              ) : null}
            </div>
            <Link
              href={`/p/${pick.slug}`}
              className="mt-1 block font-serif text-sm font-bold leading-snug text-[var(--text-primary)] hover:underline"
            >
              {pick.title}
            </Link>
            <p className="mt-1 text-[11px] text-[var(--text-muted)]">
              {formatRelativeDate(pick.publishedAt)}
            </p>
          </div>
        ))}
      </div>
      <Link
        href="/?tab=featured"
        className="mt-4 inline-block text-xs text-[#1A8917] hover:underline"
      >
        See the full list
      </Link>
    </section>
  );
}

