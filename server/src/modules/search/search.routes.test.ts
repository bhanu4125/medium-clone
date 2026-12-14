import request from 'supertest';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { createApp } from '../../app.js';
import { prisma } from '../../lib/prisma.js';

vi.mock('../../lib/prisma.js', () => ({
  prisma: {
    article: { findMany: vi.fn() },
    user: { findMany: vi.fn() },
    publication: { findMany: vi.fn() },
    tag: { findMany: vi.fn() },
  },
}));

const mockedPrisma = prisma as unknown as {
  article: { findMany: ReturnType<typeof vi.fn> };
  user: { findMany: ReturnType<typeof vi.fn> };
  publication: { findMany: ReturnType<typeof vi.fn> };
  tag: { findMany: ReturnType<typeof vi.fn> };
};

describe('Search API routes', () => {
  const app = createApp();

  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('GET /api/search returns multi-entity search results', async () => {
    mockedPrisma.article.findMany.mockResolvedValue([]);
    mockedPrisma.user.findMany.mockResolvedValue([]);
    mockedPrisma.publication.findMany.mockResolvedValue([]);
    mockedPrisma.tag.findMany.mockResolvedValue([
      { id: 't1', name: 'Design Systems', slug: 'design-systems' },
    ]);

    const res = await request(app).get('/api/search?q=Design');
    expect(res.status).toBe(200);
    expect(res.body.tags).toHaveLength(1);
  });

  it('GET /api/search rejects missing query parameter', async () => {
    const res = await request(app).get('/api/search');
    expect(res.status).toBe(400);
    expect(res.body.error.code).toBe('VALIDATION_ERROR');
  });
});

