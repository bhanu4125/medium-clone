import request from 'supertest';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { createApp } from '../../app.js';
import { env } from '../../config/env.js';
import { prisma } from '../../lib/prisma.js';
import { signAccessToken } from '../../utils/jwt.js';

const txMock = {
  article: { findUnique: vi.fn() },
  clap: {
    findUnique: vi.fn(),
    create: vi.fn(),
    update: vi.fn(),
    aggregate: vi.fn(),
  },
};

vi.mock('../../lib/prisma.js', () => ({
  prisma: {
    $transaction: vi.fn((cb: (tx: typeof txMock) => Promise<unknown>) => cb(txMock)),
  },
}));

describe('Claps API routes', () => {
  const app = createApp();
  const token = signAccessToken({
    sub: 'user_1',
    email: 'demo@medium.local',
    username: 'demoreader',
  });

  beforeEach(() => {
    vi.clearAllMocks();
    (prisma.$transaction as ReturnType<typeof vi.fn>).mockImplementation(
      (cb: (tx: typeof txMock) => Promise<unknown>) => cb(txMock),
    );
  });

  it('requires authentication on POST /api/articles/:id/clap', async () => {
    const res = await request(app).post('/api/articles/art_1/clap').send({ increment: 1 });
    expect(res.status).toBe(401);
  });

  it('increments clap count atomically for authenticated user', async () => {
    txMock.article.findUnique.mockResolvedValue({ id: 'art_1' });
    txMock.clap.findUnique.mockResolvedValue({ id: 'clap_1', count: 10 });
    txMock.clap.update.mockResolvedValue({ id: 'clap_1', count: 15 });
    txMock.clap.aggregate.mockResolvedValue({ _sum: { count: 120 } });

    const res = await request(app)
      .post('/api/articles/art_1/clap')
      .set('Cookie', [`${env.COOKIE_NAME}=${token}`])
      .send({ increment: 5 });

    expect(res.status).toBe(200);
    expect(res.body).toEqual({
      articleId: 'art_1',
      userClaps: 15,
      totalClaps: 120,
      remainingClaps: 35,
    });
  });
});

