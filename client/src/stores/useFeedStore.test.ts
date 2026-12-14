import { beforeEach, describe, expect, it, vi } from 'vitest';
import { apiRequest } from '@/lib/api';
import { useFeedStore } from './useFeedStore';

vi.mock('@/lib/api', () => ({
  apiRequest: vi.fn(),
}));

const mockedApi = apiRequest as unknown as ReturnType<typeof vi.fn>;

describe('useFeedStore', () => {
  beforeEach(() => {
    vi.clearAllMocks();
    useFeedStore.setState({
      tab: 'for-you',
      topic: 'for-you',
      items: [],
      nextCursor: null,
      hasMore: false,
      isLoading: false,
      isLoadingMore: false,
      mutedIds: [],
    });
  });

  it('fetches feed articles and updates claps optimistically', async () => {
    mockedApi.mockResolvedValue({
      items: [
        {
          id: 'a1',
          title: 'Test Article',
          subtitle: null,
          slug: 'test-article',
          excerpt: null,
          coverImageUrl: null,
          readingTimeMins: 4,
          isMemberOnly: false,
          isFeatured: false,
          publishedAt: null,
          author: { id: 'u1', name: 'Elena', username: 'elena', avatarUrl: null, isVerified: true },
          publication: null,
          tags: [],
          totalClaps: 10,
          commentCount: 1,
        },
      ],
      nextCursor: null,
      hasMore: false,
    });

    await useFeedStore.getState().fetchFeed(true);
    expect(useFeedStore.getState().items).toHaveLength(1);

    useFeedStore.getState().incrementArticleClaps('a1', 5);
    expect(useFeedStore.getState().items[0]?.totalClaps).toBe(15);

    useFeedStore.getState().muteArticleOrAuthor('a1');
    expect(useFeedStore.getState().items).toHaveLength(0);
  });
});

