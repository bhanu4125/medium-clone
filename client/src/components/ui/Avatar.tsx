'use client';

import { cn } from '@/lib/cn';

export type AvatarSize = 'xs' | 'sm' | 'md' | 'lg' | 'xl';

export interface AvatarProps {
  src?: string | null;
  name: string;
  size?: AvatarSize;
  shape?: 'circle' | 'rounded';
  className?: string;
}

const SIZE_MAP: Record<AvatarSize, string> = {
  xs: 'h-5 w-5 text-[10px]',
  sm: 'h-6 w-6 text-xs',
  md: 'h-8 w-8 text-xs',
  lg: 'h-12 w-12 text-base',
  xl: 'h-20 w-20 text-2xl',
};

function getInitials(name: string): string {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return 'M';
  if (parts.length === 1) return parts[0]!.charAt(0).toUpperCase();
  return `${parts[0]!.charAt(0)}${parts[parts.length - 1]!.charAt(0)}`.toUpperCase();
}

export function Avatar({
  src,
  name,
  size = 'md',
  shape = 'circle',
  className,
}: AvatarProps) {
  const shapeClass = shape === 'circle' ? 'rounded-full' : 'rounded-md';

  if (src) {
    return (
      <img
        src={src}
        alt={name}
        className={cn(
          'shrink-0 object-cover bg-[var(--bg-subtle)]',
          SIZE_MAP[size],
          shapeClass,
          className,
        )}
      />
    );
  }

  return (
    <span
      role="img"
      aria-label={name}
      className={cn(
        'inline-flex shrink-0 items-center justify-center bg-[#1A8917] font-medium text-white select-none',
        SIZE_MAP[size],
        shapeClass,
        className,
      )}
    >
      {getInitials(name)}
    </span>
  );
}

