import { beforeEach, describe, expect, it, vi } from 'vitest';
import { BadRequestError, NotFoundError } from '../../lib/errors.js';
import { prisma } from '../../lib/prisma.js';
import { addArticleClap, MAX_CLAPS_PER_USER } from './claps.service.js';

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

describe('claps.service', () => {
  beforeEach(() => {
    vi.clearAllMocks();
    (prisma.$transaction as ReturnType<typeof vi.fn>).mockImplementation(
      (cb: (tx: typeof txMock) => Promise<unknown>) => cb(txMock),
    );
  });

  it('throws NotFoundError when article does not exist', async () => {
    txMock.article.findUnique.mockResolvedValue(null);
    await expect(addArticleClap('missing', 'user_1', 1)).rejects.toBeInstanceOf(NotFoundError);
  });

  it('creates initial clap record and returns totals', async () => {
    txMock.article.findUnique.mockResolvedValue({ id: 'art_1' });
    txMock.clap.findUnique.mockResolvedValue(null);
    txMock.clap.create.mockResolvedValue({ id: 'clap_1', count: 5 });
    txMock.clap.aggregate.mockResolvedValue({ _sum: { count: 105 } });

    const res = await addArticleClap('art_1', 'user_1', 5);
    expect(res).toEqual({
      articleId: 'art_1',
      userClaps: 5,
      totalClaps: 105,
      remainingClaps: 45,
    });
    expect(txMock.clap.create).toHaveBeenCalledTimes(1);
  });

  it('caps claps at 50 per user per article', async () => {
    txMock.article.findUnique.mockResolvedValue({ id: 'art_1' });
    txMock.clap.findUnique.mockResolvedValue({ id: 'clap_1', count: 47 });
    txMock.clap.update.mockResolvedValue({ id: 'clap_1', count: 50 });
    txMock.clap.aggregate.mockResolvedValue({ _sum: { count: 250 } });

    const res = await addArticleClap('art_1', 'user_1', 10);
    expect(res.userClaps).toBe(MAX_CLAPS_PER_USER);
    expect(res.remainingClaps).toBe(0);
  });

  it('throws BadRequestError if user already reached 50 claps', async () => {
    txMock.article.findUnique.mockResolvedValue({ id: 'art_1' });
    txMock.clap.findUnique.mockResolvedValue({ id: 'clap_1', count: 50 });

    await expect(addArticleClap('art_1', 'user_1', 1)).rejects.toBeInstanceOf(BadRequestError);
  });
});

