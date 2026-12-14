import { beforeEach, describe, expect, it, vi } from 'vitest';
import { prisma } from '../../lib/prisma.js';
import {
  buildHighlightedSnippet,
  executeGlobalSearch,
  sanitizeSearchQuery,
} from './search.service.js';

vi.mock('../../lib/prisma.js', () => ({
  prisma: {
    article: { findMany: vi.fn() },
    user: { findMany: vi.fn() },
    publication: { findMany: vi.fn() },
    tag: { findMany: vi.fn() },
  },
}));

const mockedPrisma = prisma as unknown as {
  article: { findMany: ReturnType<typeof vi.fn> };
  user: { findMany: ReturnType<typeof vi.fn> };
  publication: { findMany: ReturnType<typeof vi.fn> };
  tag: { findMany: ReturnType<typeof vi.fn> };
};

describe('search.service', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('sanitizes dangerous characters from search queries', () => {
    expect(sanitizeSearchQuery('  <script>%typescript\\  ')).toBe('scripttypescript');
  });

  it('builds highlighted snippets with <mark> tags', () => {
    const snippet = buildHighlightedSnippet(
      'Building resilient TypeScript monorepos at scale',
      'typescript',
    );
    expect(snippet).toBe('Building resilient <mark>TypeScript</mark> monorepos at scale');
  });

  it('searches across articles, authors, publications, and tags', async () => {
    mockedPrisma.article.findMany.mockResolvedValue([
      {
        id: 'art_1',
        title: 'TypeScript Monorepos',
        subtitle: 'Strict typing patterns',
        slug: 'typescript-monorepos',
        excerpt: 'Strict typing patterns',
        coverImageUrl: null,
        readingTimeMins: 5,
        author: { id: 'u1', name: 'Elena', username: 'elena', avatarUrl: null },
      },
    ]);
    mockedPrisma.user.findMany.mockResolvedValue([
      { id: 'u1', name: 'Elena', username: 'elena', bio: 'TypeScript', avatarUrl: null, isVerified: true },
    ]);
    mockedPrisma.publication.findMany.mockResolvedValue([]);
    mockedPrisma.tag.findMany.mockResolvedValue([
      { id: 't1', name: 'TypeScript', slug: 'typescript' },
    ]);

    const res = await executeGlobalSearch('TypeScript', 5);

    expect(res.query).toBe('TypeScript');
    expect(res.articles[0]?.highlightedTitle).toContain('<mark>TypeScript</mark>');
    expect(res.authors).toHaveLength(1);
    expect(res.tags).toHaveLength(1);
  });
});

