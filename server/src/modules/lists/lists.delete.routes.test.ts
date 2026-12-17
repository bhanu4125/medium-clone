import express from 'express';
import cookieParser from 'cookie-parser';
import request from 'supertest';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { env } from '../../config/env.js';
import { prisma } from '../../lib/prisma.js';
import { errorHandler } from '../../middleware/errorHandler.js';
import { signAccessToken } from '../../utils/jwt.js';
import { listsDeleteRouter } from './lists.delete.routes.js';

vi.mock('../../lib/prisma.js', () => ({
  prisma: {
    readingList: {
      findUnique: vi.fn(),
      delete: vi.fn(),
    },
  },
}));

const mockedPrisma = prisma as unknown as {
  readingList: {
    findUnique: ReturnType<typeof vi.fn>;
    delete: ReturnType<typeof vi.fn>;
  };
};

describe('Lists delete route', () => {
  const app = express();
  app.use(cookieParser());
  app.use('/api/lists', listsDeleteRouter);
  app.use(errorHandler);

  const token = signAccessToken({
    sub: 'user_1',
    email: 'demo@medium.local',
    username: 'demoreader',
  });

  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('deletes owned reading list and forbids non-owners', async () => {
    mockedPrisma.readingList.findUnique.mockResolvedValueOnce({ id: 'l1', userId: 'other' });
    const forbidden = await request(app)
      .delete('/api/lists/l1')
      .set('Cookie', [`${env.COOKIE_NAME}=${token}`]);
    expect(forbidden.status).toBe(403);

    mockedPrisma.readingList.findUnique.mockResolvedValueOnce({ id: 'l1', userId: 'user_1' });
    mockedPrisma.readingList.delete.mockResolvedValue({ id: 'l1' });
    const ok = await request(app)
      .delete('/api/lists/l1')
      .set('Cookie', [`${env.COOKIE_NAME}=${token}`]);
    expect(ok.status).toBe(200);
    expect(ok.body).toEqual({ deleted: true, id: 'l1' });
  });
});
