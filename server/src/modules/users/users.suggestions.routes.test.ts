import express from 'express';
import request from 'supertest';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { prisma } from '../../lib/prisma.js';
import { usersSuggestionsRouter } from './users.suggestions.routes.js';

vi.mock('../../lib/prisma.js', () => ({
  prisma: {
    user: { findMany: vi.fn() },
  },
}));

const mockedPrisma = prisma as unknown as {
  user: { findMany: ReturnType<typeof vi.fn> };
};

describe('Who-to-follow suggestions route', () => {
  const app = express();
  app.use('/api/users', usersSuggestionsRouter);

  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('GET /api/users/suggestions/who-to-follow returns suggested authors', async () => {
    mockedPrisma.user.findMany.mockResolvedValue([
      { id: 'u1', name: 'Elena Rostova', username: 'elenarostova', isVerified: true },
    ]);

    const res = await request(app).get('/api/users/suggestions/who-to-follow');
    expect(res.status).toBe(200);
    expect(res.body.suggestions).toHaveLength(1);
  });
});
