import request from 'supertest';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { createApp } from '../../app.js';
import { env } from '../../config/env.js';
import { prisma } from '../../lib/prisma.js';
import { signAccessToken } from '../../utils/jwt.js';

vi.mock('../../lib/prisma.js', () => ({
  prisma: {
    gameScore: {
      findFirst: vi.fn(),
      create: vi.fn(),
    },
  },
}));

const mockedPrisma = prisma as unknown as {
  gameScore: {
    findFirst: ReturnType<typeof vi.fn>;
    create: ReturnType<typeof vi.fn>;
  };
};

describe('Games API routes', () => {
  const app = createApp();
  const token = signAccessToken({
    sub: 'user_1',
    email: 'demo@medium.local',
    username: 'demoreader',
  });

  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('requires authentication on POST /api/games/score', async () => {
    const res = await request(app).post('/api/games/score').send({
      gameType: 'TRIVIA',
      score: 500,
    });
    expect(res.status).toBe(401);
  });

  it('increments streak on win and persists score', async () => {
    mockedPrisma.gameScore.findFirst.mockResolvedValue({ streak: 3 });
    mockedPrisma.gameScore.create.mockResolvedValue({
      id: 'gs_1',
      gameType: 'CONNECTIONS',
      score: 400,
      won: true,
      streak: 4,
    });

    const res = await request(app)
      .post('/api/games/score')
      .set('Cookie', [`${env.COOKIE_NAME}=${token}`])
      .send({ gameType: 'CONNECTIONS', score: 400, won: true });

    expect(res.status).toBe(201);
    expect(res.body.streak).toBe(4);
    expect(res.body.gameScore.score).toBe(400);
  });

  it('resets streak to 0 on loss', async () => {
    mockedPrisma.gameScore.findFirst.mockResolvedValue({ streak: 5 });
    mockedPrisma.gameScore.create.mockResolvedValue({
      id: 'gs_2',
      gameType: 'TRIVIA',
      score: 100,
      won: false,
      streak: 0,
    });

    const res = await request(app)
      .post('/api/games/score')
      .set('Cookie', [`${env.COOKIE_NAME}=${token}`])
      .send({ gameType: 'TRIVIA', score: 100, won: false });

    expect(res.status).toBe(201);
    expect(res.body.streak).toBe(0);
  });
});

