'use client';

import { useState } from 'react';
import { Lock, Plus } from 'lucide-react';
import { Button, Modal, Tabs } from '@/components/ui';
import { apiRequest } from '@/lib/api';
import { useToastStore } from '@/stores/useToastStore';

type LibraryTab = 'your-lists' | 'saved-lists' | 'highlights' | 'reading-history';

const LIBRARY_TABS = [
  { id: 'your-lists', label: 'Your lists' },
  { id: 'saved-lists', label: 'Saved lists' },
  { id: 'highlights', label: 'Highlights' },
  { id: 'reading-history', label: 'Reading history' },
] as const;

interface LibraryListCard {
  id: string;
  name: string;
  description: string;
  storyCount: number;
  isPrivate: boolean;
}

const INITIAL_LISTS: LibraryListCard[] = [
  {
    id: 'list-1',
    name: 'Reading list',
    description: 'Saved stories for weekend reading',
    storyCount: 4,
    isPrivate: true,
  },
  {
    id: 'list-2',
    name: 'Systems & Typography',
    description: 'Essays on editorial UI and distributed software',
    storyCount: 7,
    isPrivate: false,
  },
];

export function LibraryView() {
  const pushToast = useToastStore((state) => state.pushToast);
  const [activeTab, setActiveTab] = useState<LibraryTab>('your-lists');
  const [lists, setLists] = useState<LibraryListCard[]>(INITIAL_LISTS);
  const [isCreateOpen, setIsCreateOpen] = useState(false);
  const [newName, setNewName] = useState('');
  const [newDesc, setNewDesc] = useState('');
  const [isPrivate, setIsPrivate] = useState(false);

  const handleCreateList = async () => {
    const trimmed = newName.trim();
    if (!trimmed) return;

    const created: LibraryListCard = {
      id: `list-${Date.now()}`,
      name: trimmed,
      description: newDesc.trim() || 'Custom reading collection',
      storyCount: 0,
      isPrivate,
    };

    setLists((prev) => [created, ...prev]);
    setNewName('');
    setNewDesc('');
    setIsPrivate(false);
    setIsCreateOpen(false);
    pushToast(`Created "${trimmed}"`, 'success');

    try {
      await apiRequest('/lists', {
        method: 'POST',
        body: JSON.stringify({ name: trimmed, description: created.description, isPrivate }),
      });
    } catch {
      // Optimistic list creation retained in offline/demo mode
    }
  };

  return (
    <div className="mx-auto max-w-4xl px-4 py-8 sm:px-6">
      <div className="flex items-center justify-between gap-4">
        <h1 className="font-serif text-3xl font-bold text-[var(--text-primary)]">Your library</h1>
        <Button variant="primary" size="md" onClick={() => setIsCreateOpen(true)}>
          <Plus className="h-4 w-4" />
          <span>New list</span>
        </Button>
      </div>

      <div className="mt-6">
        <Tabs
          tabs={LIBRARY_TABS}
          activeTab={activeTab}
          onChange={setActiveTab}
          layoutId="library-tab-underline"
        />
      </div>

      <div className="mt-6">
        {activeTab === 'your-lists' ? (
          <div className="grid gap-4 sm:grid-cols-2">
            {lists.map((list) => (
              <div
                key={list.id}
                className="rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-elevated)] p-5"
              >
                <div className="flex items-center justify-between">
                  <h2 className="font-serif text-xl font-bold text-[var(--text-primary)]">
                    {list.name}
                  </h2>
                  {list.isPrivate ? (
                    <Lock className="h-4 w-4 text-[var(--text-secondary)]" aria-label="Private list" />
                  ) : null}
                </div>
                <p className="mt-1.5 text-xs text-[var(--text-secondary)]">{list.description}</p>
                <p className="mt-4 text-xs font-medium text-[var(--text-muted)]">
                  {list.storyCount} {list.storyCount === 1 ? 'story' : 'stories'}
                </p>
              </div>
            ))}
          </div>
        ) : null}

        {activeTab === 'saved-lists' ? (
          <p className="py-10 text-center text-sm text-[var(--text-secondary)]">
            No saved community lists yet. Bookmark lists from other writers to see them here.
          </p>
        ) : null}

        {activeTab === 'highlights' ? (
          <div className="rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-elevated)] p-5">
            <blockquote className="border-l-2 border-[#FFC017] pl-3 font-serif text-base italic text-[var(--text-primary)]">
              &ldquo;Great editorial typography disappears behind the ideas it carries.&rdquo;
            </blockquote>
            <p className="mt-2 text-xs text-[var(--text-secondary)]">
              Highlighted in Designing Dark Editorial Interfaces That Breathe
            </p>
          </div>
        ) : null}

        {activeTab === 'reading-history' ? (
          <p className="py-10 text-center text-sm text-[var(--text-secondary)]">
            Stories you read will appear here in chronological order.
          </p>
        ) : null}
      </div>

      <Modal
        isOpen={isCreateOpen}
        onClose={() => setIsCreateOpen(false)}
        title="Create new list"
      >
        <div className="space-y-3.5">
          <div>
            <label className="mb-1 block text-xs text-[var(--text-secondary)]">List name</label>
            <input
              type="text"
              value={newName}
              onChange={(e) => setNewName(e.target.value)}
              placeholder="e.g. Distributed Systems"
              className="w-full rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-primary)] px-3 py-2 text-sm focus:outline-none"
            />
          </div>
          <div>
            <label className="mb-1 block text-xs text-[var(--text-secondary)]">Description</label>
            <input
              type="text"
              value={newDesc}
              onChange={(e) => setNewDesc(e.target.value)}
              placeholder="Optional note about this collection"
              className="w-full rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-primary)] px-3 py-2 text-sm focus:outline-none"
            />
          </div>
          <label className="flex items-center gap-2 text-xs text-[var(--text-secondary)]">
            <input
              type="checkbox"
              checked={isPrivate}
              onChange={(e) => setIsPrivate(e.target.checked)}
              className="accent-[#1A8917]"
            />
            <span>Make it private</span>
          </label>
          <div className="flex justify-end gap-2 pt-2">
            <Button variant="secondary" onClick={() => setIsCreateOpen(false)}>
              Cancel
            </Button>
            <Button variant="primary" onClick={() => void handleCreateList()}>
              Create
            </Button>
          </div>
        </div>
      </Modal>
    </div>
  );
}

