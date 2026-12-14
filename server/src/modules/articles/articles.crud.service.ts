import { ArticleStatus } from '@prisma/client';
import { ForbiddenError, NotFoundError } from '../../lib/errors.js';
import { prisma } from '../../lib/prisma.js';
import { calculateReadTimeMins } from '../../utils/readTime.js';
import { generateArticleSlug } from '../../utils/slug.js';
import type {
  CreateArticleInput,
  PublishArticleInput,
  UpdateArticleInput,
} from './articles.crud.schema.js';

function normalizeTagSlug(name: string): string {
  return name
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, '')
    .replace(/\s+/g, '-');
}

async function resolveTagConnectOrCreate(tags?: string[]) {
  if (!tags || tags.length === 0) return undefined;
  return {
    set: [],
    connectOrCreate: tags.map((tagName) => {
      const slug = normalizeTagSlug(tagName);
      return {
        where: { slug },
        create: { name: tagName.trim(), slug },
      };
    }),
  };
}

export async function createDraftArticle(authorId: string, input: CreateArticleInput) {
  const slug = generateArticleSlug(input.title);
  const readingTimeMins = calculateReadTimeMins(input.content);

  return prisma.article.create({
    data: {
      title: input.title,
      subtitle: input.subtitle ?? null,
      slug,
      content: input.content,
      excerpt: input.excerpt ?? null,
      coverImageUrl: input.coverImageUrl ?? null,
      readingTimeMins,
      status: ArticleStatus.DRAFT,
      isMemberOnly: input.isMemberOnly,
      authorId,
      publicationId: input.publicationId ?? null,
      ...(input.tags && input.tags.length > 0
        ? {
            tags: {
              connectOrCreate: input.tags.map((tagName) => {
                const tagSlug = normalizeTagSlug(tagName);
                return {
                  where: { slug: tagSlug },
                  create: { name: tagName.trim(), slug: tagSlug },
                };
              }),
            },
          }
        : {}),
    },
    include: {
      tags: true,
      publication: { select: { id: true, name: true, slug: true } },
    },
  });
}

export async function updateArticleDraft(
  articleId: string,
  authorId: string,
  input: UpdateArticleInput,
) {
  const existing = await prisma.article.findUnique({
    where: { id: articleId },
    select: { id: true, authorId: true, content: true },
  });

  if (!existing) {
    throw new NotFoundError('Article not found');
  }
  if (existing.authorId !== authorId) {
    throw new ForbiddenError('You can only edit your own stories');
  }

  const nextContent = input.content ?? existing.content;
  const readingTimeMins = calculateReadTimeMins(nextContent);
  const tagsUpdate = await resolveTagConnectOrCreate(input.tags);

  return prisma.article.update({
    where: { id: articleId },
    data: {
      ...(input.title !== undefined ? { title: input.title } : {}),
      ...(input.subtitle !== undefined ? { subtitle: input.subtitle } : {}),
      ...(input.content !== undefined ? { content: input.content } : {}),
      ...(input.excerpt !== undefined ? { excerpt: input.excerpt } : {}),
      ...(input.coverImageUrl !== undefined ? { coverImageUrl: input.coverImageUrl } : {}),
      ...(input.isMemberOnly !== undefined ? { isMemberOnly: input.isMemberOnly } : {}),
      ...(input.publicationId !== undefined ? { publicationId: input.publicationId } : {}),
      readingTimeMins,
      ...(tagsUpdate ? { tags: tagsUpdate } : {}),
    },
    include: {
      tags: true,
      publication: { select: { id: true, name: true, slug: true } },
    },
  });
}

export async function publishArticle(
  articleId: string,
  authorId: string,
  input: PublishArticleInput,
) {
  const existing = await prisma.article.findUnique({
    where: { id: articleId },
    select: { id: true, authorId: true, publishedAt: true, content: true },
  });

  if (!existing) {
    throw new NotFoundError('Article not found');
  }
  if (existing.authorId !== authorId) {
    throw new ForbiddenError('You can only publish your own stories');
  }

  const tagsUpdate = await resolveTagConnectOrCreate(input.tags);

  return prisma.article.update({
    where: { id: articleId },
    data: {
      ...(input.title !== undefined ? { title: input.title } : {}),
      ...(input.subtitle !== undefined ? { subtitle: input.subtitle } : {}),
      ...(input.excerpt !== undefined ? { excerpt: input.excerpt } : {}),
      ...(input.coverImageUrl !== undefined ? { coverImageUrl: input.coverImageUrl } : {}),
      ...(input.isMemberOnly !== undefined ? { isMemberOnly: input.isMemberOnly } : {}),
      ...(input.publicationId !== undefined ? { publicationId: input.publicationId } : {}),
      status: input.status,
      publishedAt: existing.publishedAt ?? new Date(),
      readingTimeMins: calculateReadTimeMins(existing.content),
      ...(tagsUpdate ? { tags: tagsUpdate } : {}),
    },
    include: {
      tags: true,
      author: {
        select: { id: true, name: true, username: true, avatarUrl: true, isVerified: true },
      },
      publication: { select: { id: true, name: true, slug: true, avatarUrl: true } },
    },
  });
}

export async function getArticleBySlug(slug: string, viewerId?: string) {
  const article = await prisma.article.findUnique({
    where: { slug },
    include: {
      author: {
        select: {
          id: true,
          name: true,
          username: true,
          bio: true,
          avatarUrl: true,
          isVerified: true,
          _count: { select: { followers: true } },
        },
      },
      publication: {
        select: { id: true, name: true, slug: true, avatarUrl: true, description: true },
      },
      tags: { select: { id: true, name: true, slug: true } },
      claps: { select: { count: true, userId: true } },
      _count: { select: { comments: true, highlights: true } },
    },
  });

  if (!article) {
    throw new NotFoundError('Story not found');
  }

  if (article.status === ArticleStatus.DRAFT && article.authorId !== viewerId) {
    throw new ForbiddenError('This draft is private');
  }

  const totalClaps = article.claps.reduce((sum, item) => sum + item.count, 0);
  const viewerClaps = viewerId
    ? (article.claps.find((item) => item.userId === viewerId)?.count ?? 0)
    : 0;

  const { claps: _claps, ...rest } = article;
  return {
    ...rest,
    totalClaps,
    viewerClaps,
    commentCount: article._count.comments,
    highlightCount: article._count.highlights,
  };
}

export async function getMyStories(authorId: string, status: ArticleStatus) {
  return prisma.article.findMany({
    where: { authorId, status },
    orderBy: { updatedAt: 'desc' },
    select: {
      id: true,
      title: true,
      subtitle: true,
      slug: true,
      readingTimeMins: true,
      status: true,
      isMemberOnly: true,
      publishedAt: true,
      createdAt: true,
      updatedAt: true,
      _count: {
        select: { comments: true, claps: true },
      },
    },
  });
}

