import request from 'supertest';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { createApp } from '../../app.js';
import { env } from '../../config/env.js';
import { prisma } from '../../lib/prisma.js';
import { signAccessToken } from '../../utils/jwt.js';

vi.mock('../../lib/prisma.js', () => ({
  prisma: {
    user: {
      findUnique: vi.fn(),
      update: vi.fn(),
    },
    follow: {
      findUnique: vi.fn(),
    },
    readingList: {
      findMany: vi.fn(),
    },
  },
}));

const mockedPrisma = prisma as unknown as {
  user: { findUnique: ReturnType<typeof vi.fn> };
  follow: { findUnique: ReturnType<typeof vi.fn> };
  readingList: { findMany: ReturnType<typeof vi.fn> };
};

describe('Public Author Profile & Lists routes', () => {
  const app = createApp();
  const token = signAccessToken({
    sub: 'user_1',
    email: 'elena@medium.local',
    username: 'elenarostova',
  });

  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('GET /api/users/:username returns public profile and pinned-first stories', async () => {
    mockedPrisma.user.findUnique.mockResolvedValue({
      id: 'user_1',
      username: 'elenarostova',
      name: 'Elena Rostova',
      bio: 'Staff engineer',
      avatarUrl: null,
      isVerified: true,
      membershipTier: 'FRIEND_OF_MEDIUM',
      createdAt: new Date().toISOString(),
      _count: { followers: 520, following: 18, articles: 4 },
      articles: [
        {
          id: 'a1',
          title: 'Pinned Architecture Essay',
          slug: 'pinned-essay',
          isPinned: true,
          claps: [{ count: 120 }],
          _count: { comments: 8 },
        },
      ],
    });

    const res = await request(app).get('/api/users/ElenaRostova');
    expect(res.status).toBe(200);
    expect(res.body.profile.username).toBe('elenarostova');
    expect(res.body.articles[0].isPinned).toBe(true);
    expect(res.body.articles[0].totalClaps).toBe(120);
  });

  it('GET /api/users/:username/lists returns only public lists for non-owners', async () => {
    mockedPrisma.user.findUnique.mockResolvedValue({ id: 'user_2' });
    mockedPrisma.readingList.findMany.mockResolvedValue([
      { id: 'list_pub', name: 'Systems Reading', isPrivate: false, _count: { items: 3 } },
    ]);

    const res = await request(app)
      .get('/api/users/marcusvance/lists')
      .set('Cookie', [`${env.COOKIE_NAME}=${token}`]);

    expect(res.status).toBe(200);
    expect(mockedPrisma.readingList.findMany).toHaveBeenCalledWith(
      expect.objectContaining({
        where: { userId: 'user_2', isPrivate: false },
      }),
    );
  });
});

