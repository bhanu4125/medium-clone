import { ArticleStatus } from '@prisma/client';
import type { NextFunction, Response } from 'express';
import { BadRequestError, NotFoundError, UnauthorizedError } from '../../lib/errors.js';
import { prisma } from '../../lib/prisma.js';
import type { AuthenticatedRequest } from '../../middleware/auth.js';
import type {
  FollowParamsInput,
  UpdateProfileInput,
  UsernameParamsInput,
} from './users.schema.js';

export async function updateProfileHandler(
  req: AuthenticatedRequest,
  res: Response,
  next: NextFunction,
): Promise<void> {
  try {
    if (!req.user) {
      throw new UnauthorizedError();
    }

    const data = req.body as UpdateProfileInput;

    const updatedUser = await prisma.user.update({
      where: { id: req.user.sub },
      data,
      select: {
        id: true,
        email: true,
        username: true,
        name: true,
        bio: true,
        avatarUrl: true,
        isVerified: true,
        membershipTier: true,
        updatedAt: true,
      },
    });

    res.status(200).json({ user: updatedUser });
  } catch (error) {
    next(error);
  }
}

export async function toggleFollowUserHandler(
  req: AuthenticatedRequest,
  res: Response,
  next: NextFunction,
): Promise<void> {
  try {
    if (!req.user) {
      throw new UnauthorizedError();
    }

    const { id: targetUserId } = req.params as unknown as FollowParamsInput;
    const followerId = req.user.sub;

    if (followerId === targetUserId) {
      throw new BadRequestError('You cannot follow yourself');
    }

    const targetUser = await prisma.user.findUnique({
      where: { id: targetUserId },
      select: { id: true },
    });

    if (!targetUser) {
      throw new NotFoundError('Target user not found');
    }

    const existingFollow = await prisma.follow.findUnique({
      where: {
        followerId_followingId: {
          followerId,
          followingId: targetUserId,
        },
      },
      select: { id: true },
    });

    if (existingFollow) {
      await prisma.follow.delete({ where: { id: existingFollow.id } });
      res.status(200).json({ following: false, targetUserId });
      return;
    }

    await prisma.follow.create({
      data: {
        followerId,
        followingId: targetUserId,
      },
    });

    res.status(200).json({ following: true, targetUserId });
  } catch (error) {
    next(error);
  }
}

export async function getPublicProfileHandler(
  req: AuthenticatedRequest,
  res: Response,
  next: NextFunction,
): Promise<void> {
  try {
    const { username } = req.params as unknown as UsernameParamsInput;

    const user = await prisma.user.findUnique({
      where: { username },
      select: {
        id: true,
        username: true,
        name: true,
        bio: true,
        avatarUrl: true,
        isVerified: true,
        membershipTier: true,
        createdAt: true,
        _count: {
          select: {
            followers: true,
            following: true,
            articles: true,
          },
        },
        articles: {
          where: { status: ArticleStatus.PUBLISHED },
          orderBy: [{ isPinned: 'desc' }, { publishedAt: 'desc' }],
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
            isPinned: true,
            publishedAt: true,
            publication: {
              select: { id: true, name: true, slug: true, avatarUrl: true },
            },
            claps: { select: { count: true } },
            _count: { select: { comments: true } },
          },
        },
      },
    });

    if (!user) {
      throw new NotFoundError('Author profile not found');
    }

    const viewerFollowing = req.user
      ? Boolean(
          await prisma.follow.findUnique({
            where: {
              followerId_followingId: {
                followerId: req.user.sub,
                followingId: user.id,
              },
            },
            select: { id: true },
          }),
        )
      : false;

    const formattedArticles = user.articles.map((a) => ({
      id: a.id,
      title: a.title,
      subtitle: a.subtitle,
      slug: a.slug,
      excerpt: a.excerpt,
      coverImageUrl: a.coverImageUrl,
      readingTimeMins: a.readingTimeMins,
      isMemberOnly: a.isMemberOnly,
      isPinned: a.isPinned,
      publishedAt: a.publishedAt,
      publication: a.publication,
      totalClaps: a.claps.reduce((s, c) => s + c.count, 0),
      commentCount: a._count.comments,
    }));

    const { articles: _raw, ...profile } = user;
    res.status(200).json({
      profile: {
        ...profile,
        viewerFollowing,
      },
      articles: formattedArticles,
    });
  } catch (error) {
    next(error);
  }
}

export async function getUserPublicListsHandler(
  req: AuthenticatedRequest,
  res: Response,
  next: NextFunction,
): Promise<void> {
  try {
    const { username } = req.params as unknown as UsernameParamsInput;

    const user = await prisma.user.findUnique({
      where: { username },
      select: { id: true },
    });

    if (!user) {
      throw new NotFoundError('User not found');
    }

    const isOwner = req.user?.sub === user.id;

    const lists = await prisma.readingList.findMany({
      where: {
        userId: user.id,
        ...(isOwner ? {} : { isPrivate: false }),
      },
      orderBy: { updatedAt: 'desc' },
      include: {
        _count: { select: { items: true } },
      },
    });

    res.status(200).json({ lists });
  } catch (error) {
    next(error);
  }
}

