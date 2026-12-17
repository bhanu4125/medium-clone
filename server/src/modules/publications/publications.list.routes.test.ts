import express from 'express';
import request from 'supertest';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { prisma } from '../../lib/prisma.js';
import { publicationsListRouter } from './publications.list.routes.js';

vi.mock('../../lib/prisma.js', () => ({
  prisma: {
    publication: { findMany: vi.fn() },
  },
}));

const mockedPrisma = prisma as unknown as {
  publication: { findMany: ReturnType<typeof vi.fn> };
};

describe('Publications directory route', () => {
  const app = express();
  app.use('/api/publications', publicationsListRouter);

  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('GET /api/publications returns publication directory', async () => {
    mockedPrisma.publication.findMany.mockResolvedValue([
      { id: 'p1', name: 'The Craft of Software', slug: 'the-craft-of-software' },
    ]);

    const res = await request(app).get('/api/publications');
    expect(res.status).toBe(200);
    expect(res.body.publications).toHaveLength(1);
  });
});
