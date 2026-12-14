import { beforeEach, describe, expect, it, vi } from 'vitest';
import { prisma } from '../../lib/prisma.js';
import { computeFeedScore, getFeedArticles, getStaffPicks } from './feed.service.js';

vi.mock('../../lib/prisma.js', () => ({
  prisma: {
    follow: {
      findMany: vi.fn(),
    },
    article: {
      findMany: vi.fn(),
    },
  },
}));

const mockedPrisma = prisma as unknown as {
  follow: { findMany: ReturnType<typeof vi.fn> };
  article: { findMany: ReturnType<typeof vi.fn> };
};

describe('feed.service', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('computes higher feed score for followed authors and matching topics', () => {
    const nowMs = Date.now();
    const baseArticle = {
      authorId: 'author_1',
      publishedAt: new Date(nowMs - 2 * 60 * 60 * 1000),
      totalClaps: 100,
      commentCount: 5,
      tags: [{ slug: 'typescript' }],
    };

    const unfollowedScore = computeFeedScore(baseArticle, {
      followedAuthorIds: new Set(),
      nowMs,
    });
    const followedAndTopicScore = computeFeedScore(baseArticle, {
      followedAuthorIds: new Set(['author_1']),
      preferredTopic: 'typescript',
      nowMs,
    });

    expect(followedAndTopicScore).toBeGreaterThan(unfollowedScore);
    expect(followedAndTopicScore - unfollowedScore).toBe(75);
  });

  it('paginates with cursor and aggregates clap + comment counts', async () => {
    mockedPrisma.follow.findMany.mockResolvedValue([{ followingId: 'author_followed' }]);
    mockedPrisma.article.findMany.mockResolvedValue([
      {
        id: 'art_1',
        title: 'First Story',
        subtitle: 'Sub 1',
        slug: 'first-story',
        content: 'word '.repeat(250),
        excerpt: 'Excerpt 1',
        coverImageUrl: null,
        readingTimeMins: 0,
        isMemberOnly: true,
        isFeatured: false,
        publishedAt: new Date(Date.now() - 1000 * 60 * 60 * 10),
        authorId: 'author_other',
        author: {
          id: 'author_other',
          name: 'Other',
          username: 'other',
          avatarUrl: null,
          isVerified: false,
        },
        publication: null,
        tags: [],
        claps: [{ count: 10 }],
        _count: { comments: 1 },
      },
      {
        id: 'art_2',
        title: 'Followed Story',
        subtitle: 'Sub 2',
        slug: 'followed-story',
        content: 'word '.repeat(300),
        excerpt: 'Excerpt 2',
        coverImageUrl: null,
        readingTimeMins: 4,
        isMemberOnly: false,
        isFeatured: false,
        publishedAt: new Date(Date.now() - 1000 * 60 * 60 * 10),
        authorId: 'author_followed',
        author: {
          id: 'author_followed',
          name: 'Followed',
          username: 'followed',
          avatarUrl: null,
          isVerified: true,
        },
        publication: null,
        tags: [],
        claps: [{ count: 25 }, { count: 15 }],
        _count: { comments: 3 },
      },
      {
        id: 'art_3',
        title: 'Overflow Story',
        subtitle: null,
        slug: 'overflow-story',
        content: 'hello',
        excerpt: null,
        coverImageUrl: null,
        readingTimeMins: 1,
        isMemberOnly: false,
        isFeatured: false,
        publishedAt: new Date(),
        authorId: 'author_other',
        author: {
          id: 'author_other',
          name: 'Other',
          username: 'other',
          avatarUrl: null,
          isVerified: false,
        },
        publication: null,
        tags: [],
        claps: [],
        _count: { comments: 0 },
      },
    ]);

    const result = await getFeedArticles({ tab: 'for-you', limit: 2 }, 'viewer_1');

    expect(result.hasMore).toBe(true);
    expect(result.nextCursor).toBe('art_2');
    expect(result.items).toHaveLength(2);
    expect(result.items[0]?.id).toBe('art_2');
    expect(result.items[0]?.totalClaps).toBe(40);
    expect(result.items[1]?.readingTimeMins).toBe(2);
  });

  it('fetches staff picks with requested limit', async () => {
    mockedPrisma.article.findMany.mockResolvedValue([{ id: 'pick_1', title: 'Staff Pick' }]);
    const picks = await getStaffPicks(3);
    expect(picks).toHaveLength(1);
    expect(mockedPrisma.article.findMany).toHaveBeenCalledWith(
      expect.objectContaining({
        take: 3,
      }),
    );
  });
});

