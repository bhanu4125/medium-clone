'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Avatar, Button, Tabs } from '@/components/ui';

type PubTab = 'latest' | 'top' | 'about';

const PUB_TABS = [
  { id: 'latest', label: 'Latest' },
  { id: 'top', label: 'Top' },
  { id: 'about', label: 'About' },
] as const;

interface PublicationHubProps {
  slug: string;
}

export function PublicationHub({ slug }: PublicationHubProps) {
  const [activeTab, setActiveTab] = useState<PubTab>('latest');
  const [isFollowing, setIsFollowing] = useState(false);

  const pubName = slug.replace(/-/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase());

  return (
    <div className="mx-auto max-w-5xl px-4 py-8 sm:px-6">
      <header className="flex flex-wrap items-center justify-between gap-4 border-b border-[var(--border-hairline)] pb-6">
        <div className="flex items-center gap-4">
          <Avatar src={null} name={pubName} size="lg" shape="rounded" />
          <div>
            <h1 className="font-serif text-3xl font-bold">{pubName}</h1>
            <p className="mt-1 text-sm text-[var(--text-secondary)]">
              Deep dives into resilient engineering, editorial UI design, and humane software.
            </p>
            <p className="mt-1 text-xs text-[var(--text-muted)]">1,420 Followers</p>
          </div>
        </div>
        <Button
          variant={isFollowing ? 'secondary' : 'primary'}
          onClick={() => setIsFollowing((prev) => !prev)}
        >
          {isFollowing ? 'Following' : 'Follow'}
        </Button>
      </header>

      <div className="mt-6">
        <Tabs
          tabs={PUB_TABS}
          activeTab={activeTab}
          onChange={setActiveTab}
          layoutId="publication-tab-underline"
        />
      </div>

      <div className="mt-6 grid gap-8 lg:grid-cols-[1fr_260px]">
        <div>
          {activeTab === 'about' ? (
            <p className="font-serif text-base leading-relaxed text-[var(--text-secondary)]">
              {pubName} publishes long-form technical essays, architecture postmortems, and design systems craft.
            </p>
          ) : (
            <article className="rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-elevated)] p-6">
              <span className="text-xs font-semibold uppercase tracking-wider text-[#FFC017]">
                Featured Story
              </span>
              <Link
                href="/p/designing-dark-editorial-interfaces-that-breathe"
                className="mt-2 block font-serif text-2xl font-bold hover:underline"
              >
                Designing Dark Editorial Interfaces That Breathe
              </Link>
              <p className="mt-2 text-sm text-[var(--text-secondary)]">
                Why #121212 surfaces, restrained contrast, and serif rhythm make long-form reading effortless.
              </p>
            </article>
          )}
        </div>

        <aside className="rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-elevated)] p-4 h-fit">
          <h2 className="text-xs font-semibold uppercase tracking-wider text-[var(--text-muted)]">
            Editors
          </h2>
          <div className="mt-3 space-y-3">
            <Link href="/@elenarostova" className="flex items-center gap-2.5 hover:underline">
              <Avatar src={null} name="Elena Rostova" size="sm" />
              <span className="text-sm font-medium">Elena Rostova</span>
            </Link>
            <Link href="/@marcusvance" className="flex items-center gap-2.5 hover:underline">
              <Avatar src={null} name="Marcus Vance" size="sm" />
              <span className="text-sm font-medium">Marcus Vance</span>
            </Link>
          </div>
        </aside>
      </div>
    </div>
  );
}
