'use client';

import { useCallback, useEffect } from 'react';
import { useIntersectionObserver } from '@/hooks/useIntersectionObserver';
import { useFeedStore } from '@/stores/useFeedStore';
import { ArticleCard } from './ArticleCard';
import { FeedSkeleton } from './FeedSkeleton';
import { FeedTabs } from './FeedTabs';
import { TopicFilterPills } from './TopicFilterPills';

export function FeedStream() {
  const tab = useFeedStore((state) => state.tab);
  const topic = useFeedStore((state) => state.topic);
  const items = useFeedStore((state) => state.items);
  const hasMore = useFeedStore((state) => state.hasMore);
  const isLoading = useFeedStore((state) => state.isLoading);
  const isLoadingMore = useFeedStore((state) => state.isLoadingMore);
  const setTab = useFeedStore((state) => state.setTab);
  const setTopic = useFeedStore((state) => state.setTopic);
  const fetchFeed = useFeedStore((state) => state.fetchFeed);

  useEffect(() => {
    void fetchFeed(true);
  }, [fetchFeed]);

  const handleLoadMore = useCallback(() => {
    void fetchFeed(false);
  }, [fetchFeed]);

  const sentinelRef = useIntersectionObserver(handleLoadMore, hasMore && !isLoadingMore);

  return (
    <section aria-label="Editorial feed" className="min-w-0 flex-1">
      <FeedTabs activeTab={tab} onChange={setTab} />
      <TopicFilterPills activeTopic={topic} onSelectTopic={setTopic} />

      {isLoading ? (
        <FeedSkeleton count={4} />
      ) : (
        <div>
          {items.map((article) => (
            <ArticleCard key={article.id} article={article} />
          ))}
        </div>
      )}

      {isLoadingMore ? <FeedSkeleton count={1} /> : null}
      <div ref={sentinelRef} className="h-4" aria-hidden="true" />
    </section>
  );
}

