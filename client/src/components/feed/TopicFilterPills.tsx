'use client';

import { Plus } from 'lucide-react';
import { cn } from '@/lib/cn';

export interface TopicOption {
  slug: string;
  label: string;
}

export const DEFAULT_FEED_TOPICS: TopicOption[] = [
  { slug: 'for-you', label: 'For you' },
  { slug: 'following', label: 'Following' },
  { slug: 'data-science', label: 'Data Science' },
  { slug: 'programming', label: 'Programming' },
  { slug: 'ai', label: 'AI' },
  { slug: 'software-engineering', label: 'Software Engineering' },
];

interface TopicFilterPillsProps {
  activeTopic: string;
  onSelectTopic: (slug: string) => void;
  onAddTopicClick?: () => void;
}

export function TopicFilterPills({
  activeTopic,
  onSelectTopic,
  onAddTopicClick,
}: TopicFilterPillsProps) {
  return (
    <div
      role="navigation"
      aria-label="Topic filters"
      className="flex items-center gap-2 overflow-x-auto py-3 no-scrollbar"
    >
      <button
        type="button"
        onClick={onAddTopicClick}
        aria-label="Customize topics"
        className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-[var(--border-hairline)] text-[var(--text-secondary)] transition-colors hover:bg-[var(--bg-hover)] hover:text-[var(--text-primary)]"
      >
        <Plus className="h-3.5 w-3.5" />
      </button>

      {DEFAULT_FEED_TOPICS.map((topic) => {
        const isActive = activeTopic === topic.slug;
        return (
          <button
            key={topic.slug}
            type="button"
            aria-pressed={isActive}
            onClick={() => onSelectTopic(topic.slug)}
            className={cn(
              'shrink-0 rounded-full px-3.5 py-1.5 text-xs transition-colors',
              isActive
                ? 'bg-[var(--text-primary)] text-[var(--bg-primary)] font-medium'
                : 'bg-[var(--bg-elevated)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]',
            )}
          >
            {topic.label}
          </button>
        );
      })}
    </div>
  );
}

