import request from 'supertest';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { createApp } from '../../app.js';
import { env } from '../../config/env.js';
import { prisma } from '../../lib/prisma.js';
import { signAccessToken } from '../../utils/jwt.js';

vi.mock('../../lib/prisma.js', () => ({
  prisma: {
    readingList: {
      findMany: vi.fn(),
      findUnique: vi.fn(),
      create: vi.fn(),
    },
    article: {
      findUnique: vi.fn(),
    },
    readingListItem: {
      findUnique: vi.fn(),
      create: vi.fn(),
      delete: vi.fn(),
    },
  },
}));

const mockedPrisma = prisma as unknown as {
  readingList: {
    findMany: ReturnType<typeof vi.fn>;
    findUnique: ReturnType<typeof vi.fn>;
    create: ReturnType<typeof vi.fn>;
  };
  article: { findUnique: ReturnType<typeof vi.fn> };
  readingListItem: {
    findUnique: ReturnType<typeof vi.fn>;
    create: ReturnType<typeof vi.fn>;
    delete: ReturnType<typeof vi.fn>;
  };
};

describe('Reading Lists API routes', () => {
  const app = createApp();
  const token = signAccessToken({
    sub: 'user_1',
    email: 'demo@medium.local',
    username: 'demoreader',
  });

  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('GET /api/lists returns user reading lists', async () => {
    mockedPrisma.readingList.findMany.mockResolvedValue([
      { id: 'list_1', name: 'Reading List', isPrivate: true, items: [], _count: { items: 0 } },
    ]);

    const res = await request(app)
      .get('/api/lists')
      .set('Cookie', [`${env.COOKIE_NAME}=${token}`]);

    expect(res.status).toBe(200);
    expect(res.body.lists).toHaveLength(1);
  });

  it('POST /api/lists creates a new reading list', async () => {
    mockedPrisma.readingList.create.mockResolvedValue({
      id: 'list_2',
      name: 'Architecture Notes',
      isPrivate: false,
      _count: { items: 0 },
    });

    const res = await request(app)
      .post('/api/lists')
      .set('Cookie', [`${env.COOKIE_NAME}=${token}`])
      .send({ name: 'Architecture Notes' });

    expect(res.status).toBe(201);
    expect(res.body.list.name).toBe('Architecture Notes');
  });

  it('POST /api/lists/:id/items saves an article with optional note', async () => {
    mockedPrisma.readingList.findUnique.mockResolvedValue({ id: 'list_1', userId: 'user_1' });
    mockedPrisma.article.findUnique.mockResolvedValue({ id: 'art_1' });
    mockedPrisma.readingListItem.findUnique.mockResolvedValue(null);
    mockedPrisma.readingListItem.create.mockResolvedValue({
      id: 'item_1',
      readingListId: 'list_1',
      articleId: 'art_1',
      note: 'Key section on caching',
    });

    const res = await request(app)
      .post('/api/lists/list_1/items')
      .set('Cookie', [`${env.COOKIE_NAME}=${token}`])
      .send({ articleId: 'art_1', note: 'Key section on caching' });

    expect(res.status).toBe(201);
    expect(res.body.item.note).toBe('Key section on caching');
  });

  it('DELETE /api/lists/:id/items/:articleId removes a saved article', async () => {
    mockedPrisma.readingList.findUnique.mockResolvedValue({ id: 'list_1', userId: 'user_1' });
    mockedPrisma.readingListItem.findUnique.mockResolvedValue({ id: 'item_1' });
    mockedPrisma.readingListItem.delete.mockResolvedValue({ id: 'item_1' });

    const res = await request(app)
      .delete('/api/lists/list_1/items/art_1')
      .set('Cookie', [`${env.COOKIE_NAME}=${token}`]);

    expect(res.status).toBe(200);
    expect(res.body).toEqual({ removed: true, readingListId: 'list_1', articleId: 'art_1' });
  });
});

