import request from 'supertest';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { createApp } from '../../app.js';
import { env } from '../../config/env.js';
import { prisma } from '../../lib/prisma.js';
import { signAccessToken } from '../../utils/jwt.js';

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

describe('Stats API routes', () => {
  const app = createApp();
  const token = signAccessToken({
    sub: 'user_1',
    email: 'elena@medium.local',
    username: 'elenarostova',
  });

  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('GET /api/stats/overview returns 401 without auth', async () => {
    const res = await request(app).get('/api/stats/overview');
    expect(res.status).toBe(401);
  });

  it('GET /api/stats/overview returns aggregated metrics for 7d/30d/90d', async () => {
    mockedPrisma.article.findMany.mockResolvedValue([]);
    mockedPrisma.articleDailyStat.findMany.mockResolvedValue([
      { date: new Date('2026-12-10T00:00:00Z'), views: 250, reads: 150, claps: 42 },
    ]);
    mockedPrisma.follow.count.mockResolvedValueOnce(50).mockResolvedValueOnce(5);

    const res = await request(app)
      .get('/api/stats/overview?range=7d')
      .set('Cookie', [`${env.COOKIE_NAME}=${token}`]);

    expect(res.status).toBe(200);
    expect(res.body.range).toBe('7d');
    expect(res.body.summary.readRatio).toBe(60);
    expect(res.body.summary.totalFollowers).toBe(50);
  });

  it('GET /api/stats/stories/:id returns per-story timeline', async () => {
    mockedPrisma.article.findUnique.mockResolvedValue({
      id: 'art_1',
      title: 'Zero-Bloat Monorepos',
      slug: 'zero-bloat-monorepos',
      authorId: 'user_1',
      publishedAt: new Date('2026-12-01T00:00:00Z'),
      readingTimeMins: 8,
    });
    mockedPrisma.articleDailyStat.findMany.mockResolvedValue([
      { date: new Date('2026-12-12T00:00:00Z'), views: 80, reads: 50, claps: 12 },
    ]);

    const res = await request(app)
      .get('/api/stats/stories/art_1?range=30d')
      .set('Cookie', [`${env.COOKIE_NAME}=${token}`]);

    expect(res.status).toBe(200);
    expect(res.body.summary.views).toBe(80);
    expect(res.body.timeline).toHaveLength(1);
  });
});

