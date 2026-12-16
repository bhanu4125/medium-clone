'use client';

import { useState } from 'react';
import { Button } from '@/components/ui';

interface TopicHeaderBannerProps {
  topicName: string;
  storyCountLabel?: string;
}

export function TopicHeaderBanner({
  topicName,
  storyCountLabel = 'Curated stories',
}: TopicHeaderBannerProps) {
  const [following, setFollowing] = useState(false);

  return (
    <div className="mb-6 flex items-center justify-between border-b border-[var(--border-hairline)] pb-5">
      <div>
        <h1 className="font-serif text-3xl font-bold">{topicName}</h1>
        <p className="mt-1 text-xs text-[var(--text-secondary)]">{storyCountLabel}</p>
      </div>
      <Button
        size="sm"
        variant={following ? 'secondary' : 'primary'}
        onClick={() => setFollowing((f) => !f)}
      >
        {following ? 'Following' : 'Follow topic'}
      </Button>
    </div>
  );
}
