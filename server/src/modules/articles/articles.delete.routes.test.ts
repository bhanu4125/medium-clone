import express from 'express';
import cookieParser from 'cookie-parser';
import request from 'supertest';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { env } from '../../config/env.js';
import { prisma } from '../../lib/prisma.js';
import { errorHandler } from '../../middleware/errorHandler.js';
import { signAccessToken } from '../../utils/jwt.js';
import { articlesDeleteRouter } from './articles.delete.routes.js';

vi.mock('../../lib/prisma.js', () => ({
  prisma: {
    article: {
      findUnique: vi.fn(),
      delete: vi.fn(),
    },
  },
}));

const mockedPrisma = prisma as unknown as {
  article: {
    findUnique: ReturnType<typeof vi.fn>;
    delete: ReturnType<typeof vi.fn>;
  };
};

describe('Articles delete route', () => {
  const app = express();
  app.use(cookieParser());
  app.use('/api/articles', articlesDeleteRouter);
  app.use(errorHandler);

  const token = signAccessToken({
    sub: 'user_1',
    email: 'elena@medium.local',
    username: 'elenarostova',
  });

  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('deletes owned article and forbids non-owners', async () => {
    mockedPrisma.article.findUnique.mockResolvedValueOnce({ id: 'a1', authorId: 'other' });
    const forbidden = await request(app)
      .delete('/api/articles/a1')
      .set('Cookie', [`${env.COOKIE_NAME}=${token}`]);
    expect(forbidden.status).toBe(403);

    mockedPrisma.article.findUnique.mockResolvedValueOnce({ id: 'a1', authorId: 'user_1' });
    mockedPrisma.article.delete.mockResolvedValue({ id: 'a1' });
    const ok = await request(app)
      .delete('/api/articles/a1')
      .set('Cookie', [`${env.COOKIE_NAME}=${token}`]);
    expect(ok.status).toBe(200);
    expect(ok.body).toEqual({ deleted: true, id: 'a1' });
  });
});
