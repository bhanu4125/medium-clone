'use client';

interface TopicChipListProps {
  topics: Array<{ id: string; name: string }>;
  onSelect?: (name: string) => void;
}

export function TopicChipList({ topics, onSelect }: TopicChipListProps) {
  if (topics.length === 0) return null;

  return (
    <div className="flex flex-wrap gap-1.5">
      {topics.map((topic) => (
        <button
          key={topic.id}
          type="button"
          onClick={() => onSelect?.(topic.name)}
          className="rounded-full bg-[var(--bg-subtle)] px-2.5 py-0.5 text-[11px] text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
        >
          {topic.name}
        </button>
      ))}
    </div>
  );
}
