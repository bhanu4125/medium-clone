import { ArticleStatus } from '@prisma/client';
import { prisma } from '../../lib/prisma.js';

export function sanitizeSearchQuery(rawQuery: string): string {
  return rawQuery.replace(/[<>%\\]/g, '').trim().slice(0, 100);
}

export function buildHighlightedSnippet(
  text: string | null | undefined,
  query: string,
  maxLength = 140,
): string {
  if (!text) return '';
  const cleanText = text.trim();
  if (!cleanText) return '';

  const lowerText = cleanText.toLowerCase();
  const lowerQuery = query.toLowerCase();
  const matchIdx = lowerText.indexOf(lowerQuery);

  let slice = cleanText;
  if (matchIdx >= 0 && cleanText.length > maxLength) {
    const start = Math.max(0, matchIdx - 40);
    const end = Math.min(cleanText.length, start + maxLength);
    slice = `${start > 0 ? '…' : ''}${cleanText.slice(start, end)}${end < cleanText.length ? '…' : ''}`;
  } else if (cleanText.length > maxLength) {
    slice = `${cleanText.slice(0, maxLength)}…`;
  }

  const escapedQuery = query.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  if (!escapedQuery) return slice;

  const regex = new RegExp(`(${escapedQuery})`, 'ig');
  return slice.replace(regex, '<mark>$1</mark>');
}

export async function executeGlobalSearch(rawQuery: string, limit: number) {
  const query = sanitizeSearchQuery(rawQuery);
  if (!query) {
    return { query: '', articles: [], authors: [], publications: [], tags: [] };
  }

  const [articles, authors, publications, tags] = await Promise.all([
    prisma.article.findMany({
      where: {
        status: ArticleStatus.PUBLISHED,
        OR: [
          { title: { contains: query, mode: 'insensitive' } },
          { subtitle: { contains: query, mode: 'insensitive' } },
          { content: { contains: query, mode: 'insensitive' } },
        ],
      },
      take: limit,
      orderBy: { publishedAt: 'desc' },
      select: {
        id: true,
        title: true,
        subtitle: true,
        slug: true,
        excerpt: true,
        coverImageUrl: true,
        readingTimeMins: true,
        author: {
          select: { id: true, name: true, username: true, avatarUrl: true },
        },
      },
    }),
    prisma.user.findMany({
      where: {
        OR: [
          { name: { contains: query, mode: 'insensitive' } },
          { username: { contains: query, mode: 'insensitive' } },
          { bio: { contains: query, mode: 'insensitive' } },
        ],
      },
      take: limit,
      select: {
        id: true,
        name: true,
        username: true,
        bio: true,
        avatarUrl: true,
        isVerified: true,
      },
    }),
    prisma.publication.findMany({
      where: {
        OR: [
          { name: { contains: query, mode: 'insensitive' } },
          { description: { contains: query, mode: 'insensitive' } },
        ],
      },
      take: limit,
      select: {
        id: true,
        name: true,
        slug: true,
        description: true,
        avatarUrl: true,
      },
    }),
    prisma.tag.findMany({
      where: {
        name: { contains: query, mode: 'insensitive' },
      },
      take: limit,
      select: {
        id: true,
        name: true,
        slug: true,
      },
    }),
  ]);

  return {
    query,
    articles: articles.map((article) => ({
      ...article,
      highlightedTitle: buildHighlightedSnippet(article.title, query, 120),
      highlightedSnippet: buildHighlightedSnippet(
        article.subtitle ?? article.excerpt,
        query,
        140,
      ),
    })),
    authors,
    publications,
    tags,
  };
}

