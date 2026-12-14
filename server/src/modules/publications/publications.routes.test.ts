import request from 'supertest';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { createApp } from '../../app.js';
import { env } from '../../config/env.js';
import { prisma } from '../../lib/prisma.js';
import { signAccessToken } from '../../utils/jwt.js';

vi.mock('../../lib/prisma.js', () => ({
  prisma: {
    publication: {
      findUnique: vi.fn(),
      create: vi.fn(),
    },
    publicationFollow: {
      findUnique: vi.fn(),
      create: vi.fn(),
      delete: vi.fn(),
    },
    article: {
      findMany: vi.fn(),
    },
  },
}));

const mockedPrisma = prisma as unknown as {
  publication: {
    findUnique: ReturnType<typeof vi.fn>;
    create: ReturnType<typeof vi.fn>;
  };
  publicationFollow: {
    findUnique: ReturnType<typeof vi.fn>;
    create: ReturnType<typeof vi.fn>;
    delete: ReturnType<typeof vi.fn>;
  };
  article: {
    findMany: ReturnType<typeof vi.fn>;
  };
};

describe('Publications API routes', () => {
  const app = createApp();
  const token = signAccessToken({
    sub: 'user_1',
    email: 'elena@medium.local',
    username: 'elenarostova',
  });

  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('GET /api/publications/:slug returns publication branding and sorted articles', async () => {
    mockedPrisma.publication.findUnique.mockResolvedValue({
      id: 'pub_1',
      name: 'The Craft of Software',
      slug: 'the-craft-of-software',
      tagline: 'Resilient engineering',
      owner: { id: 'user_1', name: 'Elena', username: 'elenarostova', avatarUrl: null, isVerified: true },
      members: [],
      _count: { followers: 1420, articles: 12 },
    });
    mockedPrisma.article.findMany.mockResolvedValue([
      {
        id: 'a1',
        title: 'Story 1',
        slug: 'story-1',
        claps: [{ count: 10 }],
        _count: { comments: 1 },
      },
      {
        id: 'a2',
        title: 'Story 2',
        slug: 'story-2',
        claps: [{ count: 50 }],
        _count: { comments: 4 },
      },
    ]);

    const res = await request(app).get('/api/publications/the-craft-of-software?tab=top');

    expect(res.status).toBe(200);
    expect(res.body.publication.followerCount).toBe(1420);
    expect(res.body.articles[0].id).toBe('a2');
  });

  it('POST /api/publications creates a new publication with owner as EDITOR', async () => {
    mockedPrisma.publication.findUnique.mockResolvedValue(null);
    mockedPrisma.publication.create.mockResolvedValue({
      id: 'pub_new',
      name: 'AI Craft',
      slug: 'ai-craft',
      _count: { followers: 0, articles: 0 },
    });

    const res = await request(app)
      .post('/api/publications')
      .set('Cookie', [`${env.COOKIE_NAME}=${token}`])
      .send({ name: 'AI Craft', tagline: 'Deep AI engineering' });

    expect(res.status).toBe(201);
    expect(res.body.publication.slug).toBe('ai-craft');
  });

  it('POST /api/publications/:id/follow toggles follow state', async () => {
    mockedPrisma.publication.findUnique.mockResolvedValue({ id: 'pub_1' });
    mockedPrisma.publicationFollow.findUnique.mockResolvedValue(null);
    mockedPrisma.publicationFollow.create.mockResolvedValue({ id: 'pf_1' });

    const res = await request(app)
      .post('/api/publications/pub_1/follow')
      .set('Cookie', [`${env.COOKIE_NAME}=${token}`]);

    expect(res.status).toBe(200);
    expect(res.body).toEqual({ following: true, publicationId: 'pub_1' });
  });
});

