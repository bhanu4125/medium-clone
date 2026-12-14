'use client';

import { useState } from 'react';
import { Bookmark, Check, Plus } from 'lucide-react';
import { apiRequest } from '@/lib/api';
import { cn } from '@/lib/cn';
import { useAuthStore } from '@/stores/useAuthStore';
import { useShellStore } from '@/stores/useShellStore';
import { useToastStore } from '@/stores/useToastStore';

interface BookmarkPopoverProps {
  articleId: string;
}

export function BookmarkPopover({ articleId }: BookmarkPopoverProps) {
  const user = useAuthStore((state) => state.user);
  const openAuthModal = useShellStore((state) => state.openAuthModal);
  const pushToast = useToastStore((state) => state.pushToast);

  const [isOpen, setIsOpen] = useState(false);
  const [savedLists, setSavedLists] = useState<string[]>([]);
  const [newListName, setNewListName] = useState('');

  const defaultLists = [
    { id: 'reading-list', name: 'Reading list' },
    { id: 'architecture', name: 'Architecture notes' },
  ];

  const handleToggleOpen = () => {
    if (!user) {
      openAuthModal('signin');
      return;
    }
    setIsOpen((prev) => !prev);
  };

  const handleToggleList = async (listId: string, listName: string) => {
    const isSaved = savedLists.includes(listId);
    setSavedLists((prev) =>
      isSaved ? prev.filter((id) => id !== listId) : [...prev, listId],
    );
    pushToast(
      isSaved ? `Removed from ${listName}` : `Saved to ${listName}`,
      'success',
    );

    try {
      if (isSaved) {
        await apiRequest(`/lists/${listId}/items/${articleId}`, { method: 'DELETE' });
      } else {
        await apiRequest(`/lists/${listId}/items`, {
          method: 'POST',
          body: JSON.stringify({ articleId }),
        });
      }
    } catch {
      // Optimistic state retained for demo mode
    }
  };

  const handleCreateList = async () => {
    const name = newListName.trim();
    if (!name) return;
    setNewListName('');
    setSavedLists((prev) => [...prev, name]);
    pushToast(`Created and saved to "${name}"`, 'success');
    setIsOpen(false);
    try {
      await apiRequest('/lists', {
        method: 'POST',
        body: JSON.stringify({ name }),
      });
    } catch {
      // Optimistic toast shown
    }
  };

  const isAnySaved = savedLists.length > 0;

  return (
    <div className="relative">
      <button
        type="button"
        onClick={handleToggleOpen}
        aria-label="Save to reading list"
        className={cn(
          'rounded-full p-1 transition-colors',
          isAnySaved
            ? 'text-[var(--text-primary)]'
            : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]',
        )}
      >
        <Bookmark className={cn('h-4 w-4', isAnySaved && 'fill-current')} />
      </button>

      {isOpen ? (
        <div
          role="dialog"
          aria-label="Save to list"
          className="absolute bottom-8 right-0 z-30 w-60 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-elevated)] p-3 shadow-2xl"
        >
          <p className="mb-2 text-xs font-semibold text-[var(--text-primary)]">Save to list</p>
          <div className="space-y-1.5">
            {defaultLists.map((list) => {
              const checked = savedLists.includes(list.id);
              return (
                <button
                  key={list.id}
                  type="button"
                  onClick={() => void handleToggleList(list.id, list.name)}
                  className="flex w-full items-center justify-between rounded-md px-2 py-1.5 text-xs text-[var(--text-primary)] hover:bg-[var(--bg-hover)]"
                >
                  <span>{list.name}</span>
                  {checked ? <Check className="h-3.5 w-3.5 text-[#1A8917]" /> : null}
                </button>
              );
            })}
          </div>
          <div className="mt-2.5 flex items-center gap-1.5 border-t border-[var(--border-hairline)] pt-2">
            <input
              type="text"
              value={newListName}
              onChange={(e) => setNewListName(e.target.value)}
              placeholder="New list..."
              className="w-full rounded bg-[var(--bg-primary)] px-2 py-1 text-xs focus:outline-none"
            />
            <button
              type="button"
              onClick={() => void handleCreateList()}
              aria-label="Create new list"
              className="rounded bg-[#1A8917] p-1 text-white hover:bg-[#156D12]"
            >
              <Plus className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>
      ) : null}
    </div>
  );
}

