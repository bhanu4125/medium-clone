import request from 'supertest';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { createApp } from '../../app.js';
import { prisma } from '../../lib/prisma.js';

vi.mock('../../lib/prisma.js', () => ({
  prisma: {
    tag: { findMany: vi.fn() },
  },
}));

const mockedPrisma = prisma as unknown as {
  tag: { findMany: ReturnType<typeof vi.fn> };
};

describe('Tags API routes', () => {
  const app = createApp();

  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('GET /api/tags/trending returns top tags ordered by article count', async () => {
    mockedPrisma.tag.findMany.mockResolvedValue([
      { id: 't1', name: 'Software Engineering', slug: 'software-engineering', _count: { articles: 8 } },
    ]);

    const res = await request(app).get('/api/tags/trending');
    expect(res.status).toBe(200);
    expect(res.body.tags).toHaveLength(1);
    expect(res.body.tags[0].slug).toBe('software-engineering');
  });
});
