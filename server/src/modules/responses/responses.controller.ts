import type { NextFunction, Response } from 'express';
import { BadRequestError, NotFoundError, UnauthorizedError } from '../../lib/errors.js';
import { prisma } from '../../lib/prisma.js';
import type { AuthenticatedRequest } from '../../middleware/auth.js';
import type {
  ClapResponseInput,
  CreateResponseInput,
  GetResponsesQueryInput,
} from './responses.schema.js';

const MAX_RESPONSE_CLAPS = 50;

const AUTHOR_SELECT = {
  id: true,
  name: true,
  username: true,
  avatarUrl: true,
  isVerified: true,
} as const;

export async function getArticleResponsesHandler(
  req: AuthenticatedRequest,
  res: Response,
  next: NextFunction,
): Promise<void> {
  try {
    const { id: articleId } = req.params as { id: string };
    const { sort } = req.query as unknown as GetResponsesQueryInput;

    const topLevel = await prisma.comment.findMany({
      where: { articleId, parentId: null },
      orderBy: { createdAt: 'desc' },
      include: {
        user: { select: AUTHOR_SELECT },
        claps: { select: { count: true } },
        replies: {
          orderBy: { createdAt: 'asc' },
          include: {
            user: { select: AUTHOR_SELECT },
            claps: { select: { count: true } },
          },
        },
      },
    });

    const formatted = topLevel.map((comment) => {
      const totalClaps = comment.claps.reduce((s, c) => s + c.count, 0);
      const replies = comment.replies.map((reply) => ({
        id: reply.id,
        body: reply.body,
        parentId: reply.parentId,
        createdAt: reply.createdAt,
        user: reply.user,
        totalClaps: reply.claps.reduce((s, c) => s + c.count, 0),
      }));

      return {
        id: comment.id,
        body: comment.body,
        parentId: comment.parentId,
        createdAt: comment.createdAt,
        user: comment.user,
        totalClaps,
        replies,
      };
    });

    if (sort === 'relevant') {
      formatted.sort(
        (a, b) =>
          b.totalClaps + b.replies.length * 2 - (a.totalClaps + a.replies.length * 2),
      );
    }

    res.status(200).json({ responses: formatted });
  } catch (error) {
    next(error);
  }
}

export async function createResponseHandler(
  req: AuthenticatedRequest,
  res: Response,
  next: NextFunction,
): Promise<void> {
  try {
    if (!req.user) throw new UnauthorizedError();

    const { id: articleId } = req.params as { id: string };
    const { body, parentId } = req.body as CreateResponseInput;

    const article = await prisma.article.findUnique({
      where: { id: articleId },
      select: { id: true },
    });

    if (!article) {
      throw new NotFoundError('Article not found');
    }

    if (parentId) {
      const parent = await prisma.comment.findUnique({
        where: { id: parentId },
        select: { id: true, articleId: true },
      });
      if (!parent || parent.articleId !== articleId) {
        throw new BadRequestError('Parent response does not belong to this article');
      }
    }

    const responseRecord = await prisma.comment.create({
      data: {
        articleId,
        userId: req.user.sub,
        body,
        parentId: parentId ?? null,
      },
      include: {
        user: { select: AUTHOR_SELECT },
      },
    });

    res.status(201).json({
      response: {
        ...responseRecord,
        totalClaps: 0,
        replies: [],
      },
    });
  } catch (error) {
    next(error);
  }
}

export async function clapResponseHandler(
  req: AuthenticatedRequest,
  res: Response,
  next: NextFunction,
): Promise<void> {
  try {
    if (!req.user) throw new UnauthorizedError();

    const { id: commentId } = req.params as { id: string };
    const { increment } = req.body as ClapResponseInput;
    const userId = req.user.sub;

    const result = await prisma.$transaction(async (tx) => {
      const comment = await tx.comment.findUnique({
        where: { id: commentId },
        select: { id: true },
      });

      if (!comment) {
        throw new NotFoundError('Response not found');
      }

      const existing = await tx.commentClap.findUnique({
        where: { userId_commentId: { userId, commentId } },
        select: { id: true, count: true },
      });

      const currentCount = existing?.count ?? 0;
      if (currentCount >= MAX_RESPONSE_CLAPS) {
        throw new BadRequestError('Maximum claps reached for this response');
      }

      const nextCount = Math.min(MAX_RESPONSE_CLAPS, currentCount + increment);

      if (existing) {
        await tx.commentClap.update({
          where: { id: existing.id },
          data: { count: nextCount },
        });
      } else {
        await tx.commentClap.create({
          data: { userId, commentId, count: nextCount },
        });
      }

      const aggregate = await tx.commentClap.aggregate({
        where: { commentId },
        _sum: { count: true },
      });

      return {
        responseId: commentId,
        userClaps: nextCount,
        totalClaps: aggregate._sum.count ?? nextCount,
      };
    });

    res.status(200).json(result);
  } catch (error) {
    next(error);
  }
}

