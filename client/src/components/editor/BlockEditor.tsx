'use client';

import { useState } from 'react';
import { Plus } from 'lucide-react';
import { Button } from '@/components/ui';
import { useAutoSave } from '@/hooks/useAutoSave';
import { countEditorWords } from '@/lib/editorSerializer';
import { cn } from '@/lib/cn';
import { useEditorStore } from '@/stores/useEditorStore';
import { FloatingToolbar } from './FloatingToolbar';
import { SlashMenu } from './SlashMenu';

interface BlockEditorProps {
  onOpenPublish: () => void;
}

export function BlockEditor({ onOpenPublish }: BlockEditorProps) {
  useAutoSave();

  const title = useEditorStore((s) => s.title);
  const subtitle = useEditorStore((s) => s.subtitle);
  const blocks = useEditorStore((s) => s.blocks);
  const activeBlockId = useEditorStore((s) => s.activeBlockId);
  const saveStatus = useEditorStore((s) => s.saveStatus);
  const setTitle = useEditorStore((s) => s.setTitle);
  const setSubtitle = useEditorStore((s) => s.setSubtitle);
  const setActiveBlockId = useEditorStore((s) => s.setActiveBlockId);
  const updateBlock = useEditorStore((s) => s.updateBlock);
  const insertBlockAfter = useEditorStore((s) => s.insertBlockAfter);
  const removeAndMergeBlock = useEditorStore((s) => s.removeAndMergeBlock);

  const [showSlashMenu, setShowSlashMenu] = useState(false);

  const activeBlock = blocks.find((b) => b.id === activeBlockId) ?? blocks[0];
  const wordCount = countEditorWords(title, subtitle, blocks);
  const readTimeMins = Math.max(1, Math.ceil(wordCount / 225));

  return (
    <div className="mx-auto max-w-[740px] px-4 py-8 sm:px-6">
      {/* Editor Status Header */}
      <div className="mb-8 flex items-center justify-between border-b border-[var(--border-hairline)] pb-4">
        <div className="flex items-center gap-3 text-xs text-[var(--text-secondary)]">
          <span>
            {saveStatus === 'saving'
              ? 'Saving...'
              : saveStatus === 'saved'
                ? 'Saved'
                : saveStatus === 'error'
                  ? 'Save failed'
                  : 'Draft'}
          </span>
          <span>·</span>
          <span>
            {wordCount} words · {readTimeMins} min read
          </span>
        </div>

        <Button variant="primary" size="sm" onClick={onOpenPublish}>
          Publish
        </Button>
      </div>

      {/* Floating Formatting Toolbar */}
      {activeBlock ? (
        <div className="mb-6">
          <FloatingToolbar
            activeType={activeBlock.type}
            isDropCap={activeBlock.dropCap}
            onFormatType={(type) => updateBlock(activeBlock.id, { type })}
            onToggleDropCap={() =>
              updateBlock(activeBlock.id, { dropCap: !activeBlock.dropCap })
            }
            onWrapSelection={(prefix, suffix) =>
              updateBlock(activeBlock.id, {
                content: `${prefix}${activeBlock.content}${suffix}`,
              })
            }
          />
        </div>
      ) : null}

      {/* Title & Subtitle */}
      <input
        type="text"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        placeholder="Title"
        aria-label="Story title"
        className="w-full bg-transparent font-serif text-4xl font-bold tracking-tight text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:outline-none"
      />
      <input
        type="text"
        value={subtitle}
        onChange={(e) => setSubtitle(e.target.value)}
        placeholder="Tell your story subtitle..."
        aria-label="Story subtitle"
        className="mt-2 w-full bg-transparent font-sans text-lg text-[var(--text-secondary)] placeholder:text-[var(--text-muted)] focus:outline-none"
      />

      {/* Block Canvas */}
      <div className="mt-8 space-y-4">
        {blocks.map((block) => (
          <div key={block.id} className="group relative flex items-start gap-2">
            <button
              type="button"
              aria-label="Add block"
              onClick={() => {
                setActiveBlockId(block.id);
                setShowSlashMenu((prev) => !prev);
              }}
              className="mt-1.5 rounded-full border border-[var(--border-hairline)] p-1 text-[var(--text-muted)] opacity-60 transition-opacity hover:opacity-100"
            >
              <Plus className="h-3.5 w-3.5" />
            </button>

            {block.type === 'divider' ? (
              <div className="w-full py-4 text-center tracking-[0.5em] text-[var(--text-secondary)]">
                · · ·
              </div>
            ) : (
              <textarea
                rows={block.type === 'code' ? 4 : 2}
                value={block.content}
                onFocus={() => setActiveBlockId(block.id)}
                onChange={(e) => {
                  const val = e.target.value;
                  if (val === '/') {
                    setShowSlashMenu(true);
                  }
                  updateBlock(block.id, { content: val });
                }}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' && !e.shiftKey && block.type !== 'code') {
                    e.preventDefault();
                    insertBlockAfter(block.id, 'paragraph');
                  }
                  if (e.key === 'Backspace' && block.content === '') {
                    e.preventDefault();
                    removeAndMergeBlock(block.id);
                  }
                }}
                placeholder="Write your story..."
                aria-label="Story block"
                className={cn(
                  'w-full resize-none bg-transparent focus:outline-none',
                  block.type === 'heading1' && 'font-serif text-3xl font-bold',
                  block.type === 'heading2' && 'font-serif text-2xl font-bold',
                  block.type === 'quote' &&
                    'border-l-2 border-[#FFC017] pl-4 font-serif text-lg italic text-[var(--text-secondary)]',
                  block.type === 'code' &&
                    'rounded-lg bg-[var(--bg-elevated)] p-3 font-mono text-sm',
                  block.type === 'paragraph' && 'font-serif text-lg leading-relaxed',
                )}
              />
            )}
          </div>
        ))}
      </div>

      {showSlashMenu && activeBlock ? (
        <div className="mt-4">
          <SlashMenu
            onInsertBlock={(type) => {
              insertBlockAfter(activeBlock.id, type);
              setShowSlashMenu(false);
            }}
          />
        </div>
      ) : null}
    </div>
  );
}
