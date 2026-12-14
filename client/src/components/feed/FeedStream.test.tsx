import { render, screen } from '@testing-library/react';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { useFeedStore } from '@/stores/useFeedStore';
import { FeedStream } from './FeedStream';

describe('FeedStream', () => {
  beforeEach(() => {
    useFeedStore.setState({
      tab: 'for-you',
      topic: 'for-you',
      items: [
        {
          id: 'a1',
          title: 'Zero-Bloat TypeScript Monorepos',
          subtitle: 'Strict boundaries at scale',
          slug: 'zero-bloat-ts',
          excerpt: 'Strict boundaries at scale',
          coverImageUrl: null,
          readingTimeMins: 5,
          isMemberOnly: false,
          isFeatured: true,
          publishedAt: new Date().toISOString(),
          author: {
            id: 'u1',
            name: 'Elena Rostova',
            username: 'elenarostova',
            avatarUrl: null,
            isVerified: true,
          },
          publication: null,
          tags: [],
          totalClaps: 420,
          commentCount: 12,
        },
      ],
      hasMore: false,
      isLoading: false,
      isLoadingMore: false,
      fetchFeed: vi.fn().mockResolvedValue(undefined),
    });
  });

  it('renders FeedTabs, TopicFilterPills, and ArticleCard list', () => {
    render(<FeedStream />);
    expect(screen.getByRole('tab', { name: 'For you' })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Programming' })).toBeInTheDocument();
    expect(screen.getByText('Zero-Bloat TypeScript Monorepos')).toBeInTheDocument();
  });
});

