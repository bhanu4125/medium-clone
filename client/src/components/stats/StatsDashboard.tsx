'use client';

import { useState } from 'react';
import { cn } from '@/lib/cn';
import { StatsChart, type DailyMetricPoint } from './StatsChart';

type RangeKey = '7d' | '30d' | '90d';

const TIMELINE_DATA: Record<RangeKey, DailyMetricPoint[]> = {
  '7d': [
    { date: '2026-12-08', views: 320, reads: 195 },
    { date: '2026-12-09', views: 410, reads: 260 },
    { date: '2026-12-10', views: 380, reads: 245 },
    { date: '2026-12-11', views: 520, reads: 340 },
    { date: '2026-12-12', views: 490, reads: 315 },
    { date: '2026-12-13', views: 610, reads: 402 },
    { date: '2026-12-14', views: 540, reads: 355 },
  ],
  '30d': [
    { date: '2026-11-20', views: 900, reads: 540 },
    { date: '2026-11-27', views: 1240, reads: 780 },
    { date: '2026-12-04', views: 1620, reads: 1050 },
    { date: '2026-12-11', views: 2150, reads: 1420 },
  ],
  '90d': [
    { date: '2026-10-01', views: 2800, reads: 1700 },
    { date: '2026-11-01', views: 4100, reads: 2620 },
    { date: '2026-12-01', views: 5910, reads: 3790 },
  ],
};

const STORY_ROWS = [
  { id: '1', title: 'Designing Dark Editorial Interfaces That Breathe', views: 3420, reads: 2210 },
  { id: '2', title: 'Zero-Bloat TypeScript Monorepos at Scale', views: 2490, reads: 1580 },
];

export function StatsDashboard() {
  const [range, setRange] = useState<RangeKey>('7d');
  const [sortBy, setSortBy] = useState<'views' | 'reads'>('views');

  const points = TIMELINE_DATA[range];
  const totalViews = points.reduce((s, p) => s + p.views, 0);
  const totalReads = points.reduce((s, p) => s + p.reads, 0);
  const readRatio = totalViews > 0 ? ((totalReads / totalViews) * 100).toFixed(1) : '0.0';

  const sortedStories = [...STORY_ROWS].sort((a, b) => b[sortBy] - a[sortBy]);

  return (
    <div className="mx-auto max-w-5xl px-4 py-8 sm:px-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <h1 className="font-serif text-3xl font-bold">Stats</h1>
        <div className="flex items-center gap-1.5 rounded-full border border-[var(--border-hairline)] bg-[var(--bg-elevated)] p-1 text-xs">
          {(['7d', '30d', '90d'] as const).map((r) => (
            <button
              key={r}
              type="button"
              onClick={() => setRange(r)}
              className={cn(
                'rounded-full px-3 py-1 transition-colors',
                range === r
                  ? 'bg-[var(--text-primary)] text-[var(--bg-primary)] font-semibold'
                  : 'text-[var(--text-secondary)]',
              )}
            >
              {r}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-6 grid gap-4 sm:grid-cols-3">
        <div className="rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-elevated)] p-5">
          <p className="text-xs text-[var(--text-secondary)]">Views ({range})</p>
          <p className="mt-1 font-serif text-3xl font-bold">{totalViews.toLocaleString()}</p>
        </div>
        <div className="rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-elevated)] p-5">
          <p className="text-xs text-[var(--text-secondary)]">Reads ({range})</p>
          <p className="mt-1 font-serif text-3xl font-bold">{totalReads.toLocaleString()}</p>
        </div>
        <div className="rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-elevated)] p-5">
          <p className="text-xs text-[var(--text-secondary)]">Read Ratio</p>
          <p className="mt-1 font-serif text-3xl font-bold text-[#FFC017]">{readRatio}%</p>
        </div>
      </div>

      <div className="mt-6">
        <StatsChart data={points} />
      </div>

      <div className="mt-8 overflow-x-auto rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-elevated)]">
        <table className="w-full text-left text-sm">
          <thead className="border-b border-[var(--border-hairline)] text-xs text-[var(--text-secondary)]">
            <tr>
              <th className="px-4 py-3">Story</th>
              <th className="px-4 py-3">
                <button type="button" onClick={() => setSortBy('views')} className="hover:underline">
                  Views
                </button>
              </th>
              <th className="px-4 py-3">
                <button type="button" onClick={() => setSortBy('reads')} className="hover:underline">
                  Reads
                </button>
              </th>
              <th className="px-4 py-3">Read ratio</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[var(--border-hairline)]">
            {sortedStories.map((story) => (
              <tr key={story.id}>
                <td className="px-4 py-3 font-medium">{story.title}</td>
                <td className="px-4 py-3">{story.views.toLocaleString()}</td>
                <td className="px-4 py-3">{story.reads.toLocaleString()}</td>
                <td className="px-4 py-3">
                  {((story.reads / story.views) * 100).toFixed(1)}%
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
