'use client';

import { useFeedStore } from '@/stores/useFeedStore';

const RECOMMENDED_TOPICS = [
  { slug: 'programming', label: 'Programming' },
  { slug: 'data-science', label: 'Data Science' },
  { slug: 'ai', label: 'AI' },
  { slug: 'software-engineering', label: 'Software Engineering' },
  { slug: 'design-systems', label: 'Design Systems' },
  { slug: 'typescript', label: 'TypeScript' },
];

export function RecommendedTopics() {
  const setTopic = useFeedStore((state) => state.setTopic);

  return (
    <section aria-label="Recommended topics">
      <h3 className="text-sm font-semibold text-[var(--text-primary)]">Recommended topics</h3>
      <div className="mt-3 flex flex-wrap gap-2">
        {RECOMMENDED_TOPICS.map((topic) => (
          <button
            key={topic.slug}
            type="button"
            onClick={() => setTopic(topic.slug)}
            className="rounded-full bg-[var(--bg-elevated)] px-3.5 py-1.5 text-xs text-[var(--text-secondary)] border border-[var(--border-hairline)] transition-colors hover:text-[var(--text-primary)]"
          >
            {topic.label}
          </button>
        ))}
      </div>
    </section>
  );
}

