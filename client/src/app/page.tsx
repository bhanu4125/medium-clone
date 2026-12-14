import Link from 'next/link';
import { FeedStream } from '@/components/feed/FeedStream';

export default function HomePage() {
  return (
    <div className="mx-auto flex max-w-6xl flex-col gap-10 px-4 py-4 sm:px-6 lg:flex-row">
      <FeedStream />

      <aside className="w-full shrink-0 border-l-0 border-[var(--border-hairline)] pt-4 lg:w-[320px] lg:border-l lg:pl-8">
        <div className="rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-elevated)] p-5">
          <p className="font-mono text-xs text-[var(--text-secondary)]">Just start writing|</p>
          <h2 className="mt-2 font-serif text-lg font-bold text-[var(--text-primary)]">
            Write, grow, and reach readers on Medium
          </h2>
          <Link
            href="/new-story"
            className="mt-4 inline-block text-xs font-medium text-[#1A8917] hover:underline"
          >
            Or just start writing! ↗
          </Link>
        </div>
      </aside>
    </div>
  );
}
