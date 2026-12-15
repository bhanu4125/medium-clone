'use client';

import { cn } from '@/lib/cn';
import type { ImageLayout } from '@/types/editor';

interface ImageBlockPreviewProps {
  src: string;
  caption?: string;
  layout?: ImageLayout;
}

const LAYOUT_CLASSES: Record<ImageLayout, string> = {
  inset: 'max-w-xl mx-auto',
  wide: 'max-w-4xl mx-auto',
  full: 'w-full',
};

export function ImageBlockPreview({
  src,
  caption,
  layout = 'inset',
}: ImageBlockPreviewProps) {
  return (
    <figure className={cn('my-6', LAYOUT_CLASSES[layout])}>
      <img src={src} alt={caption ?? 'Story image'} className="w-full rounded-lg object-cover" />
      {caption ? (
        <figcaption className="mt-2 text-center text-xs text-[var(--text-secondary)]">
          {caption}
        </figcaption>
      ) : null}
    </figure>
  );
}
