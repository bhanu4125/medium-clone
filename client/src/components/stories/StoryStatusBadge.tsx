'use client';

import { Badge } from '@/components/ui';

interface StoryStatusBadgeProps {
  status: 'DRAFT' | 'PUBLISHED' | 'UNLISTED';
}

export function StoryStatusBadge({ status }: StoryStatusBadgeProps) {
  if (status === 'PUBLISHED') {
    return <Badge variant="gold">Published</Badge>;
  }
  if (status === 'UNLISTED') {
    return <Badge variant="outline">Unlisted</Badge>;
  }
  return <Badge variant="default">Draft</Badge>;
}
