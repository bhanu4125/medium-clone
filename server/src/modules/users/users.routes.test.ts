import request from 'supertest';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { createApp } from '../../app.js';
import { env } from '../../config/env.js';
import { prisma } from '../../lib/prisma.js';
import { signAccessToken } from '../../utils/jwt.js';

vi.mock('../../lib/prisma.js', () => ({
  prisma: {
    user: {
      findFirst: vi.fn(),
      findUnique: vi.fn(),
      create: vi.fn(),
      update: vi.fn(),
    },
    follow: {
      findUnique: vi.fn(),
      create: vi.fn(),
      delete: vi.fn(),
    },
  },
}));

const mockedPrisma = prisma as unknown as {
  user: {
    findUnique: ReturnType<typeof vi.fn>;
    update: ReturnType<typeof vi.fn>;
  };
  follow: {
    findUnique: ReturnType<typeof vi.fn>;
    create: ReturnType<typeof vi.fn>;
    delete: ReturnType<typeof vi.fn>;
  };
};

describe('Users API routes', () => {
  const app = createApp();
  const token = signAccessToken({
    sub: 'user_1',
    email: 'demo@medium.local',
    username: 'demoreader',
  });

  beforeEach(() => {
    vi.clearAllMocks();
  });

  describe('PATCH /api/users/profile', () => {
    it('requires authentication', async () => {
      const res = await request(app).patch('/api/users/profile').send({ name: 'New Name' });
      expect(res.status).toBe(401);
    });

    it('updates authenticated user profile and returns 200', async () => {
      mockedPrisma.user.update.mockResolvedValue({
        id: 'user_1',
        email: 'demo@medium.local',
        username: 'demoreader',
        name: 'Alex Mercer Jr.',
        bio: 'Updated bio',
        avatarUrl: null,
        isVerified: false,
        membershipTier: 'FREE',
        updatedAt: new Date().toISOString(),
      });

      const res = await request(app)
        .patch('/api/users/profile')
        .set('Cookie', [`${env.COOKIE_NAME}=${token}`])
        .send({ name: 'Alex Mercer Jr.', bio: 'Updated bio' });

      expect(res.status).toBe(200);
      expect(res.body.user.name).toBe('Alex Mercer Jr.');
      expect(res.body.user.bio).toBe('Updated bio');
    });

    it('rejects empty body with 400 VALIDATION_ERROR', async () => {
      const res = await request(app)
        .patch('/api/users/profile')
        .set('Cookie', [`${env.COOKIE_NAME}=${token}`])
        .send({});

      expect(res.status).toBe(400);
      expect(res.body.error.code).toBe('VALIDATION_ERROR');
    });
  });

  describe('POST /api/users/:id/follow', () => {
    it('prevents following yourself with 400', async () => {
      const res = await request(app)
        .post('/api/users/user_1/follow')
        .set('Cookie', [`${env.COOKIE_NAME}=${token}`]);

      expect(res.status).toBe(400);
      expect(res.body.error.code).toBe('BAD_REQUEST');
    });

    it('returns 404 if target user does not exist', async () => {
      mockedPrisma.user.findUnique.mockResolvedValue(null);

      const res = await request(app)
        .post('/api/users/user_missing/follow')
        .set('Cookie', [`${env.COOKIE_NAME}=${token}`]);

      expect(res.status).toBe(404);
    });

    it('creates follow relationship when not already following', async () => {
      mockedPrisma.user.findUnique.mockResolvedValue({ id: 'user_2' });
      mockedPrisma.follow.findUnique.mockResolvedValue(null);
      mockedPrisma.follow.create.mockResolvedValue({ id: 'follow_1' });

      const res = await request(app)
        .post('/api/users/user_2/follow')
        .set('Cookie', [`${env.COOKIE_NAME}=${token}`]);

      expect(res.status).toBe(200);
      expect(res.body).toEqual({ following: true, targetUserId: 'user_2' });
      expect(mockedPrisma.follow.create).toHaveBeenCalledTimes(1);
    });

    it('removes follow relationship when already following', async () => {
      mockedPrisma.user.findUnique.mockResolvedValue({ id: 'user_2' });
      mockedPrisma.follow.findUnique.mockResolvedValue({ id: 'follow_1' });
      mockedPrisma.follow.delete.mockResolvedValue({ id: 'follow_1' });

      const res = await request(app)
        .post('/api/users/user_2/follow')
        .set('Cookie', [`${env.COOKIE_NAME}=${token}`]);

      expect(res.status).toBe(200);
      expect(res.body).toEqual({ following: false, targetUserId: 'user_2' });
      expect(mockedPrisma.follow.delete).toHaveBeenCalledWith({ where: { id: 'follow_1' } });
    });
  });
});

