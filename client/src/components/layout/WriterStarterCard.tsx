'use client';

import Link from 'next/link';

export function WriterStarterCard() {
  return (
    <div className="rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-elevated)] p-5">
      <p className="inline-flex items-center font-mono text-xs text-[var(--text-secondary)]">
        <span>Just start writing</span>
        <span
          aria-hidden="true"
          className="ml-0.5 inline-block h-3.5 w-[2px] animate-pulse bg-[#FFC017]"
        />
      </p>
      <h2 className="mt-2 font-serif text-lg font-bold leading-snug text-[var(--text-primary)]">
        Write, grow, and reach readers on Medium
      </h2>
      <ul className="mt-3 space-y-2 text-xs text-[var(--text-secondary)]">
        <li>
          <Link href="/new-story" className="hover:text-[var(--text-primary)] hover:underline">
            Get your ten-step writing starter kit ↗
          </Link>
        </li>
        <li>
          <Link href="/new-story" className="hover:text-[var(--text-primary)] hover:underline">
            Read Medium tips &amp; tricks ↗
          </Link>
        </li>
        <li>
          <Link
            href="/new-story"
            className="font-medium text-[#1A8917] hover:underline"
          >
            Or just start writing! ↗
          </Link>
        </li>
      </ul>
    </div>
  );
}

