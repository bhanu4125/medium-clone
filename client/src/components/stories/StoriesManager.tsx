'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Copy, Edit3, Trash2 } from 'lucide-react';
import { Button, Modal, Tabs } from '@/components/ui';
import { formatRelativeDate } from '@/lib/formatters';
import { useToastStore } from '@/stores/useToastStore';

type StoriesTab = 'DRAFT' | 'PUBLISHED' | 'RESPONSES';

const STORIES_TABS = [
  { id: 'DRAFT', label: 'Drafts' },
  { id: 'PUBLISHED', label: 'Published' },
  { id: 'RESPONSES', label: 'Responses' },
] as const;

export interface StorySummary {
  id: string;
  title: string;
  slug: string;
  readingTimeMins: number;
  status: StoriesTab;
  updatedAt: string;
}

const INITIAL_STORIES: StorySummary[] = [
  {
    id: 'st-1',
    title: 'Designing Dark Editorial Interfaces That Breathe',
    slug: 'designing-dark-editorial-interfaces-that-breathe',
    readingTimeMins: 6,
    status: 'PUBLISHED',
    updatedAt: new Date(Date.now() - 1000 * 60 * 60 * 24 * 3).toISOString(),
  },
  {
    id: 'st-2',
    title: 'Scaling Strict TypeScript Monorepos to 25,000 LOC',
    slug: 'scaling-strict-typescript-monorepos',
    readingTimeMins: 8,
    status: 'DRAFT',
    updatedAt: new Date(Date.now() - 1000 * 60 * 60 * 5).toISOString(),
  },
];

export function StoriesManager() {
  const pushToast = useToastStore((s) => s.pushToast);
  const [activeTab, setActiveTab] = useState<StoriesTab>('DRAFT');
  const [stories, setStories] = useState<StorySummary[]>(INITIAL_STORIES);
  const [pendingDelete, setPendingDelete] = useState<StorySummary | null>(null);

  const visibleStories = stories.filter((s) => s.status === activeTab);

  const handleCopyLink = async (slug: string) => {
    await navigator.clipboard?.writeText(`${window.location.origin}/p/${slug}`);
    pushToast('Story link copied!', 'success');
  };

  const confirmDelete = () => {
    if (!pendingDelete) return;
    setStories((prev) => prev.filter((s) => s.id !== pendingDelete.id));
    pushToast(`Deleted "${pendingDelete.title}"`, 'default');
    setPendingDelete(null);
  };

  return (
    <div className="mx-auto max-w-4xl px-4 py-8 sm:px-6">
      <div className="flex items-center justify-between gap-4">
        <h1 className="font-serif text-3xl font-bold">Your stories</h1>
        <Link href="/new-story">
          <Button variant="primary" size="md">
            Write a story
          </Button>
        </Link>
      </div>

      <div className="mt-6">
        <Tabs
          tabs={STORIES_TABS}
          activeTab={activeTab}
          onChange={setActiveTab}
          layoutId="stories-tab-underline"
        />
      </div>

      <div className="mt-4 divide-y divide-[var(--border-hairline)]">
        {visibleStories.length === 0 ? (
          <p className="py-12 text-center text-sm text-[var(--text-secondary)]">
            No {activeTab.toLowerCase()} stories yet.
          </p>
        ) : (
          visibleStories.map((story) => (
            <div key={story.id} className="flex items-center justify-between gap-4 py-5">
              <div>
                <Link
                  href={story.status === 'PUBLISHED' ? `/p/${story.slug}` : '/new-story'}
                  className="font-serif text-lg font-bold hover:underline"
                >
                  {story.title}
                </Link>
                <p className="mt-1 text-xs text-[var(--text-secondary)]">
                  Updated {formatRelativeDate(story.updatedAt)} · {story.readingTimeMins} min read
                </p>
              </div>
              <div className="flex items-center gap-2">
                <Link
                  href="/new-story"
                  aria-label={`Edit ${story.title}`}
                  className="rounded-full p-2 text-[var(--text-secondary)] hover:bg-[var(--bg-hover)] hover:text-[var(--text-primary)]"
                >
                  <Edit3 className="h-4 w-4" />
                </Link>
                <button
                  type="button"
                  aria-label={`Copy link for ${story.title}`}
                  onClick={() => void handleCopyLink(story.slug)}
                  className="rounded-full p-2 text-[var(--text-secondary)] hover:bg-[var(--bg-hover)] hover:text-[var(--text-primary)]"
                >
                  <Copy className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  aria-label={`Delete ${story.title}`}
                  onClick={() => setPendingDelete(story)}
                  className="rounded-full p-2 text-red-400 hover:bg-red-500/10"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
            </div>
          ))
        )}
      </div>

      <Modal
        isOpen={pendingDelete !== null}
        onClose={() => setPendingDelete(null)}
        title="Delete story?"
        description="This action permanently removes the story from your workspace."
      >
        <div className="flex justify-end gap-2 pt-2">
          <Button variant="secondary" onClick={() => setPendingDelete(null)}>
            Cancel
          </Button>
          <Button variant="danger" onClick={confirmDelete}>
            Delete
          </Button>
        </div>
      </Modal>
    </div>
  );
}
