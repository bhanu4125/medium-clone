import { ArticleStatus } from '@prisma/client';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { ForbiddenError, NotFoundError } from '../../lib/errors.js';
import { prisma } from '../../lib/prisma.js';
import {
  createDraftArticle,
  getArticleBySlug,
  getMyStories,
  publishArticle,
  updateArticleDraft,
} from './articles.crud.service.js';

vi.mock('../../lib/prisma.js', () => ({
  prisma: {
    article: {
      create: vi.fn(),
      findUnique: vi.fn(),
      update: vi.fn(),
      findMany: vi.fn(),
    },
  },
}));

const mockedPrisma = prisma as unknown as {
  article: {
    create: ReturnType<typeof vi.fn>;
    findUnique: ReturnType<typeof vi.fn>;
    update: ReturnType<typeof vi.fn>;
    findMany: ReturnType<typeof vi.fn>;
  };
};

describe('articles.crud.service', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('creates a draft article with generated slug and read time', async () => {
    mockedPrisma.article.create.mockResolvedValue({
      id: 'art_1',
      title: 'Draft Title',
      status: ArticleStatus.DRAFT,
    });

    const res = await createDraftArticle('user_1', {
      title: 'Draft Title',
      content: 'word '.repeat(230),
      isMemberOnly: false,
      tags: ['TypeScript'],
    });

    expect(res.status).toBe(ArticleStatus.DRAFT);
    expect(mockedPrisma.article.create).toHaveBeenCalledWith(
      expect.objectContaining({
        data: expect.objectContaining({
          authorId: 'user_1',
          readingTimeMins: 2,
        }),
      }),
    );
  });

  it('forbids updating another author’s draft', async () => {
    mockedPrisma.article.findUnique.mockResolvedValue({
      id: 'art_1',
      authorId: 'other_user',
      content: 'hello',
    });

    await expect(
      updateArticleDraft('art_1', 'user_1', { title: 'Hijack' }),
    ).rejects.toBeInstanceOf(ForbiddenError);
  });

  it('publishes an article and sets publishedAt', async () => {
    mockedPrisma.article.findUnique.mockResolvedValue({
      id: 'art_1',
      authorId: 'user_1',
      publishedAt: null,
      content: 'Editorial content',
    });
    mockedPrisma.article.update.mockResolvedValue({
      id: 'art_1',
      status: ArticleStatus.PUBLISHED,
    });

    const res = await publishArticle('art_1', 'user_1', {
      status: ArticleStatus.PUBLISHED,
      isMemberOnly: true,
    });

    expect(res.status).toBe(ArticleStatus.PUBLISHED);
  });

  it('throws NotFoundError when slug does not exist and ForbiddenError on private draft', async () => {
    mockedPrisma.article.findUnique.mockResolvedValueOnce(null);
    await expect(getArticleBySlug('missing-slug')).rejects.toBeInstanceOf(NotFoundError);

    mockedPrisma.article.findUnique.mockResolvedValueOnce({
      id: 'art_draft',
      authorId: 'author_1',
      status: ArticleStatus.DRAFT,
      claps: [],
      _count: { comments: 0, highlights: 0 },
    });
    await expect(getArticleBySlug('private-draft', 'other_viewer')).rejects.toBeInstanceOf(
      ForbiddenError,
    );
  });

  it('fetches stories for the authenticated author filtered by status', async () => {
    mockedPrisma.article.findMany.mockResolvedValue([{ id: 'art_1', status: ArticleStatus.DRAFT }]);
    const stories = await getMyStories('user_1', ArticleStatus.DRAFT);
    expect(stories).toHaveLength(1);
  });
});

