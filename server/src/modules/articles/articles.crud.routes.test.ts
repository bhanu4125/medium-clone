import { ArticleStatus } from '@prisma/client';
import request from 'supertest';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { createApp } from '../../app.js';
import { env } from '../../config/env.js';
import { prisma } from '../../lib/prisma.js';
import { signAccessToken } from '../../utils/jwt.js';

vi.mock('../../lib/prisma.js', () => ({
  prisma: {
    article: {
      create: vi.fn(),
      findUnique: vi.fn(),
      update: vi.fn(),
      findMany: vi.fn(),
    },
  },
}));

const mockedPrisma = prisma as unknown as {
  article: {
    create: ReturnType<typeof vi.fn>;
    findUnique: ReturnType<typeof vi.fn>;
    update: ReturnType<typeof vi.fn>;
    findMany: ReturnType<typeof vi.fn>;
  };
};

describe('Articles CRUD & Lifecycle routes', () => {
  const app = createApp();
  const token = signAccessToken({
    sub: 'user_1',
    email: 'elena@medium.local',
    username: 'elenarostova',
  });

  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('POST /api/articles creates a new draft', async () => {
    mockedPrisma.article.create.mockResolvedValue({
      id: 'art_1',
      title: 'Block Editor Architecture',
      status: ArticleStatus.DRAFT,
      tags: [],
    });

    const res = await request(app)
      .post('/api/articles')
      .set('Cookie', [`${env.COOKIE_NAME}=${token}`])
      .send({ title: 'Block Editor Architecture', content: '<p>Hello</p>' });

    expect(res.status).toBe(201);
    expect(res.body.article.status).toBe(ArticleStatus.DRAFT);
  });

  it('PATCH /api/articles/:id auto-saves draft changes', async () => {
    mockedPrisma.article.findUnique.mockResolvedValue({
      id: 'art_1',
      authorId: 'user_1',
      content: 'Old',
    });
    mockedPrisma.article.update.mockResolvedValue({
      id: 'art_1',
      title: 'Updated Title',
      readingTimeMins: 1,
    });

    const res = await request(app)
      .patch('/api/articles/art_1')
      .set('Cookie', [`${env.COOKIE_NAME}=${token}`])
      .send({ title: 'Updated Title' });

    expect(res.status).toBe(200);
    expect(res.body.article.title).toBe('Updated Title');
  });

  it('POST /api/articles/:id/publish publishes story with member-only flag', async () => {
    mockedPrisma.article.findUnique.mockResolvedValue({
      id: 'art_1',
      authorId: 'user_1',
      publishedAt: null,
      content: 'Full story',
    });
    mockedPrisma.article.update.mockResolvedValue({
      id: 'art_1',
      status: ArticleStatus.PUBLISHED,
      isMemberOnly: true,
    });

    const res = await request(app)
      .post('/api/articles/art_1/publish')
      .set('Cookie', [`${env.COOKIE_NAME}=${token}`])
      .send({ isMemberOnly: true, tags: ['Architecture'] });

    expect(res.status).toBe(200);
    expect(res.body.article.status).toBe(ArticleStatus.PUBLISHED);
  });

  it('GET /api/articles/slug/:slug returns full article with aggregated claps', async () => {
    mockedPrisma.article.findUnique.mockResolvedValue({
      id: 'art_1',
      title: 'Published Story',
      slug: 'published-story-1234',
      status: ArticleStatus.PUBLISHED,
      authorId: 'user_1',
      claps: [{ count: 12, userId: 'user_1' }, { count: 8, userId: 'user_2' }],
      _count: { comments: 3, highlights: 2 },
    });

    const res = await request(app)
      .get('/api/articles/slug/published-story-1234')
      .set('Cookie', [`${env.COOKIE_NAME}=${token}`]);

    expect(res.status).toBe(200);
    expect(res.body.article.totalClaps).toBe(20);
    expect(res.body.article.viewerClaps).toBe(12);
  });

  it('GET /api/articles/me/stories returns author stories by status', async () => {
    mockedPrisma.article.findMany.mockResolvedValue([
      { id: 'art_1', title: 'Draft 1', status: ArticleStatus.DRAFT },
    ]);

    const res = await request(app)
      .get('/api/articles/me/stories?status=DRAFT')
      .set('Cookie', [`${env.COOKIE_NAME}=${token}`]);

    expect(res.status).toBe(200);
    expect(res.body.stories).toHaveLength(1);
  });
});

