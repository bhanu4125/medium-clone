import express from 'express';
import request from 'supertest';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { prisma } from '../../lib/prisma.js';
import { articlesRelatedRouter } from './articles.related.routes.js';

vi.mock('../../lib/prisma.js', () => ({
  prisma: {
    article: { findMany: vi.fn() },
  },
}));

const mockedPrisma = prisma as unknown as {
  article: { findMany: ReturnType<typeof vi.fn> };
};

describe('Related articles route', () => {
  const app = express();
  app.use('/api/articles', articlesRelatedRouter);

  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('GET /api/articles/:id/related returns up to 3 related stories', async () => {
    mockedPrisma.article.findMany.mockResolvedValue([
      { id: 'a2', title: 'Next Story', slug: 'next-story', readingTimeMins: 5 },
    ]);

    const res = await request(app).get('/api/articles/a1/related');
    expect(res.status).toBe(200);
    expect(res.body.items).toHaveLength(1);
  });
});
