import { beforeEach, describe, expect, it, vi } from 'vitest';
import { ForbiddenError, NotFoundError } from '../../lib/errors.js';
import { prisma } from '../../lib/prisma.js';
import {
  calculateReadRatio,
  getCreatorStatsOverview,
  getStoryStatsById,
} from './stats.service.js';

vi.mock('../../lib/prisma.js', () => ({
  prisma: {
    article: { findMany: vi.fn(), findUnique: vi.fn() },
    articleDailyStat: { findMany: vi.fn() },
    follow: { count: vi.fn() },
  },
}));

const mockedPrisma = prisma as unknown as {
  article: {
    findMany: ReturnType<typeof vi.fn>;
    findUnique: ReturnType<typeof vi.fn>;
  };
  articleDailyStat: { findMany: ReturnType<typeof vi.fn> };
  follow: { count: ReturnType<typeof vi.fn> };
};

describe('stats.service', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('computes read ratio safely including zero-view edge case', () => {
    expect(calculateReadRatio(0, 0)).toBe(0);
    expect(calculateReadRatio(200, 125)).toBe(62.5);
  });

  it('aggregates creator overview stats, timeline, and per-story breakdown', async () => {
    mockedPrisma.article.findMany.mockResolvedValue([
      {
        id: 'art_1',
        title: 'Editorial Typography',
        slug: 'editorial-typography',
        publishedAt: new Date('2026-12-01T10:00:00Z'),
        readingTimeMins: 5,
        dailyStats: [{ views: 100, reads: 60, claps: 25 }],
      },
    ]);
    mockedPrisma.articleDailyStat.findMany.mockResolvedValue([
      { date: new Date('2026-12-01T00:00:00Z'), views: 60, reads: 35, claps: 15 },
      { date: new Date('2026-12-02T00:00:00Z'), views: 40, reads: 25, claps: 10 },
    ]);
    mockedPrisma.follow.count.mockResolvedValueOnce(120).mockResolvedValueOnce(14);

    const overview = await getCreatorStatsOverview('user_1', '30d');

    expect(overview.summary).toEqual({
      views: 100,
      reads: 60,
      readRatio: 60,
      claps: 25,
      totalFollowers: 120,
      followerGrowth: 14,
    });
    expect(overview.timeline).toHaveLength(2);
    expect(overview.stories[0]?.readRatio).toBe(60);
  });

  it('enforces ownership on getStoryStatsById', async () => {
    mockedPrisma.article.findUnique.mockResolvedValueOnce(null);
    await expect(getStoryStatsById('missing', 'user_1', '7d')).rejects.toBeInstanceOf(
      NotFoundError,
    );

    mockedPrisma.article.findUnique.mockResolvedValueOnce({
      id: 'art_1',
      authorId: 'other_user',
    });
    await expect(getStoryStatsById('art_1', 'user_1', '7d')).rejects.toBeInstanceOf(
      ForbiddenError,
    );
  });
});

