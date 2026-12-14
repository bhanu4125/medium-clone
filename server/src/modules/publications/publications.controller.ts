import { ArticleStatus, PublicationRole } from '@prisma/client';
import type { NextFunction, Response } from 'express';
import { ConflictError, NotFoundError, UnauthorizedError } from '../../lib/errors.js';
import { prisma } from '../../lib/prisma.js';
import type { AuthenticatedRequest } from '../../middleware/auth.js';
import type {
  CreatePublicationInput,
  PublicationStoriesQueryInput,
} from './publications.schema.js';

function slugifyPublicationName(name: string): string {
  return name
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, '')
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-')
    .slice(0, 60);
}

export async function getPublicationBySlugHandler(
  req: AuthenticatedRequest,
  res: Response,
  next: NextFunction,
): Promise<void> {
  try {
    const { slug } = req.params as { slug: string };
    const { tab } = req.query as unknown as PublicationStoriesQueryInput;

    const publication = await prisma.publication.findUnique({
      where: { slug },
      include: {
        owner: {
          select: { id: true, name: true, username: true, avatarUrl: true, isVerified: true },
        },
        members: {
          include: {
            user: {
              select: {
                id: true,
                name: true,
                username: true,
                bio: true,
                avatarUrl: true,
                isVerified: true,
              },
            },
          },
        },
        _count: {
          select: { followers: true, articles: true },
        },
      },
    });

    if (!publication) {
      throw new NotFoundError('Publication not found');
    }

    const viewerFollowing = req.user
      ? Boolean(
          await prisma.publicationFollow.findUnique({
            where: {
              publicationId_userId: {
                publicationId: publication.id,
                userId: req.user.sub,
              },
            },
            select: { id: true },
          }),
        )
      : false;

    const articles =
      tab === 'about'
        ? []
        : await prisma.article.findMany({
            where: { publicationId: publication.id, status: ArticleStatus.PUBLISHED },
            orderBy: { publishedAt: 'desc' },
            take: 20,
            select: {
              id: true,
              title: true,
              subtitle: true,
              slug: true,
              excerpt: true,
              coverImageUrl: true,
              readingTimeMins: true,
              isMemberOnly: true,
              publishedAt: true,
              author: {
                select: { id: true, name: true, username: true, avatarUrl: true, isVerified: true },
              },
              claps: { select: { count: true } },
              _count: { select: { comments: true } },
            },
          });

    const formattedArticles = articles.map((a) => ({
      id: a.id,
      title: a.title,
      subtitle: a.subtitle,
      slug: a.slug,
      excerpt: a.excerpt,
      coverImageUrl: a.coverImageUrl,
      readingTimeMins: a.readingTimeMins,
      isMemberOnly: a.isMemberOnly,
      publishedAt: a.publishedAt,
      author: a.author,
      totalClaps: a.claps.reduce((sum, c) => sum + c.count, 0),
      commentCount: a._count.comments,
    }));

    if (tab === 'top') {
      formattedArticles.sort((a, b) => b.totalClaps - a.totalClaps);
    }

    res.status(200).json({
      publication: {
        ...publication,
        followerCount: publication._count.followers,
        articleCount: publication._count.articles,
        viewerFollowing,
      },
      articles: formattedArticles,
    });
  } catch (error) {
    next(error);
  }
}

export async function createPublicationHandler(
  req: AuthenticatedRequest,
  res: Response,
  next: NextFunction,
): Promise<void> {
  try {
    if (!req.user) throw new UnauthorizedError();

    const data = req.body as CreatePublicationInput;
    const slug = data.slug ?? slugifyPublicationName(data.name);

    const existing = await prisma.publication.findUnique({
      where: { slug },
      select: { id: true },
    });

    if (existing) {
      throw new ConflictError('A publication with that slug already exists');
    }

    const publication = await prisma.publication.create({
      data: {
        name: data.name,
        slug,
        tagline: data.tagline ?? null,
        description: data.description ?? null,
        avatarUrl: data.avatarUrl ?? null,
        coverUrl: data.coverUrl ?? null,
        ownerId: req.user.sub,
        members: {
          create: {
            userId: req.user.sub,
            role: PublicationRole.EDITOR,
          },
        },
      },
      include: {
        _count: { select: { followers: true, articles: true } },
      },
    });

    res.status(201).json({ publication });
  } catch (error) {
    next(error);
  }
}

export async function toggleFollowPublicationHandler(
  req: AuthenticatedRequest,
  res: Response,
  next: NextFunction,
): Promise<void> {
  try {
    if (!req.user) throw new UnauthorizedError();

    const { id: publicationId } = req.params as { id: string };
    const userId = req.user.sub;

    const publication = await prisma.publication.findUnique({
      where: { id: publicationId },
      select: { id: true },
    });

    if (!publication) {
      throw new NotFoundError('Publication not found');
    }

    const existing = await prisma.publicationFollow.findUnique({
      where: {
        publicationId_userId: { publicationId, userId },
      },
      select: { id: true },
    });

    if (existing) {
      await prisma.publicationFollow.delete({ where: { id: existing.id } });
      res.status(200).json({ following: false, publicationId });
      return;
    }

    await prisma.publicationFollow.create({
      data: { publicationId, userId },
    });

    res.status(200).json({ following: true, publicationId });
  } catch (error) {
    next(error);
  }
}

