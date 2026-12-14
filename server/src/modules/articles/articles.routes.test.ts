import request from 'supertest';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { createApp } from '../../app.js';
import { prisma } from '../../lib/prisma.js';

vi.mock('../../lib/prisma.js', () => ({
  prisma: {
    follow: { findMany: vi.fn() },
    article: { findMany: vi.fn() },
  },
}));

const mockedPrisma = prisma as unknown as {
  follow: { findMany: ReturnType<typeof vi.fn> };
  article: { findMany: ReturnType<typeof vi.fn> };
};

describe('Articles API routes', () => {
  const app = createApp();

  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('GET /api/articles/feed returns paginated editorial feed', async () => {
    mockedPrisma.article.findMany.mockResolvedValue([
      {
        id: 'art_1',
        title: 'Dark Editorial UI',
        subtitle: 'Designing for long-form',
        slug: 'dark-editorial-ui',
        content: 'Editorial content',
        excerpt: 'Designing for long-form',
        coverImageUrl: null,
        readingTimeMins: 5,
        isMemberOnly: true,
        isFeatured: true,
        publishedAt: new Date().toISOString(),
        authorId: 'auth_1',
        author: {
          id: 'auth_1',
          name: 'Elena Rostova',
          username: 'elenarostova',
          avatarUrl: null,
          isVerified: true,
        },
        publication: null,
        tags: [{ id: 't1', name: 'Design', slug: 'design' }],
        claps: [{ count: 50 }],
        _count: { comments: 4 },
      },
    ]);

    const res = await request(app).get('/api/articles/feed?tab=featured&limit=10');

    expect(res.status).toBe(200);
    expect(res.body.items).toHaveLength(1);
    expect(res.body.items[0].totalClaps).toBe(50);
    expect(res.body.hasMore).toBe(false);
  });

  it('GET /api/articles/feed rejects invalid tab query', async () => {
    const res = await request(app).get('/api/articles/feed?tab=invalid');
    expect(res.status).toBe(400);
    expect(res.body.error.code).toBe('VALIDATION_ERROR');
  });

  it('GET /api/articles/staff-picks returns curated staff picks', async () => {
    mockedPrisma.article.findMany.mockResolvedValue([
      {
        id: 'pick_1',
        title: 'How I Built a Zero-Bloat Monorepo',
        slug: 'how-i-built-zero-bloat-monorepo',
        publishedAt: new Date().toISOString(),
        author: {
          id: 'auth_1',
          name: 'Elena Rostova',
          username: 'elenarostova',
          avatarUrl: null,
          isVerified: true,
        },
        publication: null,
      },
    ]);

    const res = await request(app).get('/api/articles/staff-picks?limit=3');
    expect(res.status).toBe(200);
    expect(res.body.items).toHaveLength(1);
  });
});

