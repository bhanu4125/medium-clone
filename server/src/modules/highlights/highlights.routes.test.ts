import { HighlightColor } from '@prisma/client';
import request from 'supertest';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { createApp } from '../../app.js';
import { env } from '../../config/env.js';
import { prisma } from '../../lib/prisma.js';
import { signAccessToken } from '../../utils/jwt.js';

vi.mock('../../lib/prisma.js', () => ({
  prisma: {
    article: { findUnique: vi.fn() },
    highlight: {
      findMany: vi.fn(),
      findUnique: vi.fn(),
      create: vi.fn(),
      delete: vi.fn(),
    },
  },
}));

const mockedPrisma = prisma as unknown as {
  article: { findUnique: ReturnType<typeof vi.fn> };
  highlight: {
    findMany: ReturnType<typeof vi.fn>;
    findUnique: ReturnType<typeof vi.fn>;
    create: ReturnType<typeof vi.fn>;
    delete: ReturnType<typeof vi.fn>;
  };
};

describe('Highlights & Margin Notes API routes', () => {
  const app = createApp();
  const token = signAccessToken({
    sub: 'user_1',
    email: 'demo@medium.local',
    username: 'demoreader',
  });

  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('GET /api/articles/:id/highlights aggregates topHighlight', async () => {
    mockedPrisma.highlight.findMany.mockResolvedValue([
      { id: 'h1', quote: 'Shared quote', color: HighlightColor.YELLOW },
      { id: 'h2', quote: 'Shared quote', color: HighlightColor.GREEN },
      { id: 'h3', quote: 'Another quote', color: HighlightColor.PINK },
    ]);

    const res = await request(app).get('/api/articles/art_1/highlights');
    expect(res.status).toBe(200);
    expect(res.body.highlights).toHaveLength(3);
    expect(res.body.topHighlight).toEqual({ quote: 'Shared quote', count: 2 });
  });

  it('POST /api/articles/:id/highlights creates highlight with margin note', async () => {
    mockedPrisma.article.findUnique.mockResolvedValue({ id: 'art_1' });
    mockedPrisma.highlight.create.mockResolvedValue({
      id: 'h_new',
      quote: 'Great editorial insight',
      note: 'Remember for architecture review',
      color: HighlightColor.YELLOW,
    });

    const res = await request(app)
      .post('/api/articles/art_1/highlights')
      .set('Cookie', [`${env.COOKIE_NAME}=${token}`])
      .send({
        quote: 'Great editorial insight',
        note: 'Remember for architecture review',
        color: HighlightColor.YELLOW,
        startPos: 10,
        endPos: 33,
      });

    expect(res.status).toBe(201);
    expect(res.body.highlight.note).toBe('Remember for architecture review');
  });

  it('DELETE /api/highlights/:id enforces ownership and deletes', async () => {
    mockedPrisma.highlight.findUnique.mockResolvedValue({ id: 'h_1', userId: 'other_user' });
    const forbiddenRes = await request(app)
      .delete('/api/highlights/h_1')
      .set('Cookie', [`${env.COOKIE_NAME}=${token}`]);
    expect(forbiddenRes.status).toBe(403);

    mockedPrisma.highlight.findUnique.mockResolvedValue({ id: 'h_1', userId: 'user_1' });
    mockedPrisma.highlight.delete.mockResolvedValue({ id: 'h_1' });
    const okRes = await request(app)
      .delete('/api/highlights/h_1')
      .set('Cookie', [`${env.COOKIE_NAME}=${token}`]);
    expect(okRes.status).toBe(200);
    expect(okRes.body).toEqual({ deleted: true, id: 'h_1' });
  });
});

