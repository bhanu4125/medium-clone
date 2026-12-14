import request from 'supertest';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { createApp } from '../../app.js';
import { env } from '../../config/env.js';
import { prisma } from '../../lib/prisma.js';
import { signAccessToken } from '../../utils/jwt.js';

const txMock = {
  comment: { findUnique: vi.fn() },
  commentClap: {
    findUnique: vi.fn(),
    create: vi.fn(),
    update: vi.fn(),
    aggregate: vi.fn(),
  },
};

vi.mock('../../lib/prisma.js', () => ({
  prisma: {
    article: { findUnique: vi.fn() },
    comment: {
      findMany: vi.fn(),
      findUnique: vi.fn(),
      create: vi.fn(),
    },
    $transaction: vi.fn((cb: (tx: typeof txMock) => Promise<unknown>) => cb(txMock)),
  },
}));

const mockedPrisma = prisma as unknown as {
  article: { findUnique: ReturnType<typeof vi.fn> };
  comment: {
    findMany: ReturnType<typeof vi.fn>;
    findUnique: ReturnType<typeof vi.fn>;
    create: ReturnType<typeof vi.fn>;
  };
};

describe('Responses API routes', () => {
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

  it('GET /api/articles/:id/responses returns threaded responses sorted by relevance', async () => {
    mockedPrisma.comment.findMany.mockResolvedValue([
      {
        id: 'c1',
        body: 'First comment',
        parentId: null,
        createdAt: new Date().toISOString(),
        user: { id: 'u1', name: 'Alex', username: 'alex', avatarUrl: null, isVerified: false },
        claps: [{ count: 2 }],
        replies: [],
      },
      {
        id: 'c2',
        body: 'Popular comment',
        parentId: null,
        createdAt: new Date().toISOString(),
        user: { id: 'u2', name: 'Elena', username: 'elena', avatarUrl: null, isVerified: true },
        claps: [{ count: 20 }],
        replies: [
          {
            id: 'r1',
            body: 'Agreed!',
            parentId: 'c2',
            createdAt: new Date().toISOString(),
            user: { id: 'u1', name: 'Alex', username: 'alex', avatarUrl: null, isVerified: false },
            claps: [{ count: 1 }],
          },
        ],
      },
    ]);

    const res = await request(app).get('/api/articles/art_1/responses?sort=relevant');
    expect(res.status).toBe(200);
    expect(res.body.responses[0].id).toBe('c2');
    expect(res.body.responses[0].replies).toHaveLength(1);
  });

  it('POST /api/articles/:id/responses creates a nested reply', async () => {
    mockedPrisma.article.findUnique.mockResolvedValue({ id: 'art_1' });
    mockedPrisma.comment.findUnique.mockResolvedValue({ id: 'c1', articleId: 'art_1' });
    mockedPrisma.comment.create.mockResolvedValue({
      id: 'r2',
      body: 'Great point on typography!',
      parentId: 'c1',
      user: { id: 'user_1', name: 'Alex', username: 'demoreader', avatarUrl: null, isVerified: false },
    });

    const res = await request(app)
      .post('/api/articles/art_1/responses')
      .set('Cookie', [`${env.COOKIE_NAME}=${token}`])
      .send({ body: 'Great point on typography!', parentId: 'c1' });

    expect(res.status).toBe(201);
    expect(res.body.response.parentId).toBe('c1');
  });

  it('POST /api/responses/:id/clap increments response clap count', async () => {
    txMock.comment.findUnique.mockResolvedValue({ id: 'c1' });
    txMock.commentClap.findUnique.mockResolvedValue(null);
    txMock.commentClap.create.mockResolvedValue({ id: 'cc_1', count: 3 });
    txMock.commentClap.aggregate.mockResolvedValue({ _sum: { count: 14 } });

    const res = await request(app)
      .post('/api/responses/c1/clap')
      .set('Cookie', [`${env.COOKIE_NAME}=${token}`])
      .send({ increment: 3 });

    expect(res.status).toBe(200);
    expect(res.body).toEqual({
      responseId: 'c1',
      userClaps: 3,
      totalClaps: 14,
    });
  });
});

