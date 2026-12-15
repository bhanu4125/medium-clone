'use client';

import { Share2 } from 'lucide-react';
import { DropdownMenu } from '@/components/ui';
import { useToastStore } from '@/stores/useToastStore';

interface ShareArticleMenuProps {
  slug: string;
  title: string;
}

export function ShareArticleMenu({ slug, title }: ShareArticleMenuProps) {
  const pushToast = useToastStore((s) => s.pushToast);

  const copyUrl = async () => {
    await navigator.clipboard?.writeText(`${window.location.origin}/p/${slug}`);
    pushToast('Link copied to clipboard!', 'success');
  };

  return (
    <DropdownMenu
      trigger={
        <button
          type="button"
          aria-label="Share article"
          className="rounded-full p-1.5 text-[var(--text-secondary)] hover:bg-[var(--bg-hover)] hover:text-[var(--text-primary)]"
        >
          <Share2 className="h-4 w-4" />
        </button>
      }
      items={[
        {
          id: 'copy',
          label: 'Copy link',
          onSelect: () => {
            void copyUrl();
          },
        },
        {
          id: 'x',
          label: `Share "${title.slice(0, 20)}..."`,
          onSelect: () => {
            void copyUrl();
          },
        },
      ]}
    />
  );
}
