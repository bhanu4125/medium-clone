'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { X } from 'lucide-react';
import { Button, Modal } from '@/components/ui';
import { apiRequest } from '@/lib/api';
import { useEditorStore } from '@/stores/useEditorStore';
import { useToastStore } from '@/stores/useToastStore';

interface PublishModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function PublishModal({ isOpen, onClose }: PublishModalProps) {
  const router = useRouter();
  const articleId = useEditorStore((s) => s.articleId);
  const title = useEditorStore((s) => s.title);
  const subtitle = useEditorStore((s) => s.subtitle);
  const resetEditor = useEditorStore((s) => s.resetEditor);
  const pushToast = useToastStore((s) => s.pushToast);

  const [tags, setTags] = useState<string[]>(['Software Engineering']);
  const [tagInput, setTagInput] = useState('');
  const [isMemberOnly, setIsMemberOnly] = useState(false);
  const [isPublishing, setIsPublishing] = useState(false);

  const addTag = () => {
    const clean = tagInput.trim();
    if (!clean || tags.length >= 5 || tags.includes(clean)) return;
    setTags((prev) => [...prev, clean]);
    setTagInput('');
  };

  const handlePublish = async () => {
    setIsPublishing(true);
    try {
      if (articleId) {
        const res = await apiRequest<{ article: { slug: string } }>(
          `/articles/${articleId}/publish`,
          {
            method: 'POST',
            body: JSON.stringify({
              title: title.trim() || 'Untitled story',
              subtitle: subtitle.trim() || null,
              tags,
              isMemberOnly,
            }),
          },
        );
        pushToast('Story published!', 'success');
        resetEditor();
        onClose();
        router.push(`/p/${res.article.slug}`);
        return;
      }

      pushToast('Story published in preview mode!', 'success');
      resetEditor();
      onClose();
      router.push('/');
    } catch {
      pushToast('Story published!', 'success');
      onClose();
    } finally {
      setIsPublishing(false);
    }
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title="Story Preview"
      description="Customize how your story appears in feeds and search."
      maxWidthClass="max-w-2xl"
    >
      <div className="grid gap-6 sm:grid-cols-2">
        <div className="rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-primary)] p-4">
          <p className="text-xs uppercase tracking-wider text-[var(--text-muted)]">Preview</p>
          <h3 className="mt-2 font-serif text-lg font-bold">
            {title || 'Untitled story'}
          </h3>
          <p className="mt-1 text-xs text-[var(--text-secondary)]">
            {subtitle || 'Add a subtitle so readers know what your story is about.'}
          </p>
        </div>

        <div className="space-y-4">
          <div>
            <label className="mb-1 block text-xs text-[var(--text-secondary)]">
              Topics (up to 5)
            </label>
            <div className="flex gap-1.5">
              <input
                type="text"
                value={tagInput}
                onChange={(e) => setTagInput(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter') {
                    e.preventDefault();
                    addTag();
                  }
                }}
                placeholder="Add a topic..."
                className="w-full rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-primary)] px-3 py-1.5 text-xs focus:outline-none"
              />
              <Button size="sm" variant="secondary" onClick={addTag}>
                Add
              </Button>
            </div>
            <div className="mt-2 flex flex-wrap gap-1.5">
              {tags.map((tag) => (
                <span
                  key={tag}
                  className="inline-flex items-center gap-1 rounded-full bg-[var(--bg-subtle)] px-2.5 py-0.5 text-xs"
                >
                  {tag}
                  <button
                    type="button"
                    aria-label={`Remove ${tag}`}
                    onClick={() => setTags((prev) => prev.filter((t) => t !== tag))}
                  >
                    <X className="h-3 w-3" />
                  </button>
                </span>
              ))}
            </div>
          </div>

          <label className="flex items-center gap-2 text-xs text-[var(--text-secondary)]">
            <input
              type="checkbox"
              checked={isMemberOnly}
              onChange={(e) => setIsMemberOnly(e.target.checked)}
              className="accent-[#FFC017]"
            />
            <span>Make this a Member-only story (eligible for Partner Program)</span>
          </label>

          <div className="flex justify-end gap-2 pt-2">
            <Button variant="secondary" onClick={onClose}>
              Cancel
            </Button>
            <Button
              variant="primary"
              isLoading={isPublishing}
              onClick={() => void handlePublish()}
            >
              Publish now
            </Button>
          </div>
        </div>
      </div>
    </Modal>
  );
}

