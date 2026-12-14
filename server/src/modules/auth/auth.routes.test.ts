import request from 'supertest';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { createApp } from '../../app.js';
import { env } from '../../config/env.js';
import { prisma } from '../../lib/prisma.js';
import { signAccessToken } from '../../utils/jwt.js';
import { hashPassword } from '../../utils/password.js';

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
    findFirst: ReturnType<typeof vi.fn>;
    findUnique: ReturnType<typeof vi.fn>;
    create: ReturnType<typeof vi.fn>;
  };
};

describe('Auth API routes', () => {
  const app = createApp();

  beforeEach(() => {
    vi.clearAllMocks();
  });

  describe('POST /api/auth/register', () => {
    it('creates a user, sets HTTP-only session cookie, and returns 201', async () => {
      mockedPrisma.user.findFirst.mockResolvedValue(null);
      mockedPrisma.user.create.mockResolvedValue({
        id: 'user_1',
        email: 'elena@medium.local',
        username: 'elenarostova',
        name: 'Elena Rostova',
        bio: null,
        avatarUrl: null,
        isVerified: false,
        membershipTier: 'FREE',
        createdAt: new Date().toISOString(),
      });

      const res = await request(app).post('/api/auth/register').send({
        email: 'elena@medium.local',
        username: 'elenarostova',
        name: 'Elena Rostova',
        password: 'StrongPassword123!',
      });

      expect(res.status).toBe(201);
      expect(res.body.user.email).toBe('elena@medium.local');
      expect(res.headers['set-cookie']?.[0]).toContain(`${env.COOKIE_NAME}=`);
      expect(res.headers['set-cookie']?.[0]).toContain('HttpOnly');
    });

    it('returns 409 when email or username already exists', async () => {
      mockedPrisma.user.findFirst.mockResolvedValue({
        email: 'elena@medium.local',
        username: 'elenarostova',
      });

      const res = await request(app).post('/api/auth/register').send({
        email: 'elena@medium.local',
        username: 'elenarostova',
        name: 'Elena Rostova',
        password: 'StrongPassword123!',
      });

      expect(res.status).toBe(409);
      expect(res.body.error.code).toBe('CONFLICT');
    });

    it('returns 400 when payload fails Zod validation', async () => {
      const res = await request(app).post('/api/auth/register').send({
        email: 'not-an-email',
        username: 'a',
        name: 'E',
        password: '123',
      });

      expect(res.status).toBe(400);
      expect(res.body.error.code).toBe('VALIDATION_ERROR');
    });
  });

  describe('POST /api/auth/login', () => {
    it('logs in valid credentials and sets HTTP-only session cookie', async () => {
      const passwordHash = await hashPassword('MediumDemo2026!');
      mockedPrisma.user.findUnique.mockResolvedValue({
        id: 'user_demo',
        email: 'demo@medium.local',
        username: 'demoreader',
        name: 'Alex Mercer',
        bio: null,
        avatarUrl: null,
        isVerified: false,
        membershipTier: 'FREE',
        createdAt: new Date().toISOString(),
        passwordHash,
      });

      const res = await request(app).post('/api/auth/login').send({
        email: 'demo@medium.local',
        password: 'MediumDemo2026!',
      });

      expect(res.status).toBe(200);
      expect(res.body.user.username).toBe('demoreader');
      expect(res.body.user.passwordHash).toBeUndefined();
      expect(res.headers['set-cookie']?.[0]).toContain(`${env.COOKIE_NAME}=`);
    });

    it('returns 401 on wrong password', async () => {
      const passwordHash = await hashPassword('MediumDemo2026!');
      mockedPrisma.user.findUnique.mockResolvedValue({
        id: 'user_demo',
        email: 'demo@medium.local',
        username: 'demoreader',
        name: 'Alex Mercer',
        passwordHash,
      });

      const res = await request(app).post('/api/auth/login').send({
        email: 'demo@medium.local',
        password: 'WrongPassword!',
      });

      expect(res.status).toBe(401);
      expect(res.body.error.code).toBe('UNAUTHORIZED');
    });
  });

  describe('POST /api/auth/logout', () => {
    it('clears the session cookie and returns 200', async () => {
      const res = await request(app).post('/api/auth/logout');
      expect(res.status).toBe(200);
      expect(res.body.message).toBe('Signed out successfully');
      expect(res.headers['set-cookie']?.[0]).toContain(`${env.COOKIE_NAME}=;`);
    });
  });

  describe('GET /api/auth/me', () => {
    it('returns 401 when unauthenticated', async () => {
      const res = await request(app).get('/api/auth/me');
      expect(res.status).toBe(401);
    });

    it('returns current authenticated user with counts', async () => {
      const token = signAccessToken({
        sub: 'user_demo',
        email: 'demo@medium.local',
        username: 'demoreader',
      });

      mockedPrisma.user.findUnique.mockResolvedValue({
        id: 'user_demo',
        email: 'demo@medium.local',
        username: 'demoreader',
        name: 'Alex Mercer',
        bio: 'Curious reader',
        avatarUrl: null,
        isVerified: false,
        membershipTier: 'FREE',
        createdAt: new Date().toISOString(),
        _count: { followers: 12, following: 4, articles: 2 },
      });

      const res = await request(app)
        .get('/api/auth/me')
        .set('Cookie', [`${env.COOKIE_NAME}=${token}`]);

      expect(res.status).toBe(200);
      expect(res.body.user.id).toBe('user_demo');
      expect(res.body.user._count.followers).toBe(12);
    });
  });
});

