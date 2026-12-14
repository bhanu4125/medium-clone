import type { NextFunction, Response } from 'express';
import {
  ConflictError,
  ForbiddenError,
  NotFoundError,
  UnauthorizedError,
} from '../../lib/errors.js';
import { prisma } from '../../lib/prisma.js';
import type { AuthenticatedRequest } from '../../middleware/auth.js';
import type {
  AddListItemInput,
  CreateListInput,
  ListIdParamsInput,
  ListItemParamsInput,
} from './lists.schema.js';

export async function getListsHandler(
  req: AuthenticatedRequest,
  res: Response,
  next: NextFunction,
): Promise<void> {
  try {
    if (!req.user) {
      throw new UnauthorizedError();
    }

    const lists = await prisma.readingList.findMany({
      where: { userId: req.user.sub },
      orderBy: { updatedAt: 'desc' },
      include: {
        items: {
          orderBy: { addedAt: 'desc' },
          include: {
            article: {
              select: {
                id: true,
                title: true,
                slug: true,
                coverImageUrl: true,
                readingTimeMins: true,
                author: {
                  select: {
                    id: true,
                    name: true,
                    username: true,
                    avatarUrl: true,
                  },
                },
              },
            },
          },
        },
        _count: {
          select: { items: true },
        },
      },
    });

    res.status(200).json({ lists });
  } catch (error) {
    next(error);
  }
}

export async function createListHandler(
  req: AuthenticatedRequest,
  res: Response,
  next: NextFunction,
): Promise<void> {
  try {
    if (!req.user) {
      throw new UnauthorizedError();
    }

    const data = req.body as CreateListInput;

    const list = await prisma.readingList.create({
      data: {
        name: data.name,
        description: data.description,
        isPrivate: data.isPrivate,
        userId: req.user.sub,
      },
      include: {
        _count: { select: { items: true } },
      },
    });

    res.status(201).json({ list });
  } catch (error) {
    next(error);
  }
}

export async function addListItemHandler(
  req: AuthenticatedRequest,
  res: Response,
  next: NextFunction,
): Promise<void> {
  try {
    if (!req.user) {
      throw new UnauthorizedError();
    }

    const { id: readingListId } = req.params as unknown as ListIdParamsInput;
    const { articleId, note } = req.body as AddListItemInput;

    const list = await prisma.readingList.findUnique({
      where: { id: readingListId },
      select: { id: true, userId: true },
    });

    if (!list) {
      throw new NotFoundError('Reading list not found');
    }
    if (list.userId !== req.user.sub) {
      throw new ForbiddenError('You can only modify your own reading lists');
    }

    const article = await prisma.article.findUnique({
      where: { id: articleId },
      select: { id: true },
    });

    if (!article) {
      throw new NotFoundError('Article not found');
    }

    const existing = await prisma.readingListItem.findUnique({
      where: {
        readingListId_articleId: { readingListId, articleId },
      },
      select: { id: true },
    });

    if (existing) {
      throw new ConflictError('Article is already saved in this reading list');
    }

    const item = await prisma.readingListItem.create({
      data: {
        readingListId,
        articleId,
        note,
      },
    });

    res.status(201).json({ item });
  } catch (error) {
    next(error);
  }
}

export async function removeListItemHandler(
  req: AuthenticatedRequest,
  res: Response,
  next: NextFunction,
): Promise<void> {
  try {
    if (!req.user) {
      throw new UnauthorizedError();
    }

    const { id: readingListId, articleId } = req.params as unknown as ListItemParamsInput;

    const list = await prisma.readingList.findUnique({
      where: { id: readingListId },
      select: { id: true, userId: true },
    });

    if (!list) {
      throw new NotFoundError('Reading list not found');
    }
    if (list.userId !== req.user.sub) {
      throw new ForbiddenError('You can only modify your own reading lists');
    }

    const existing = await prisma.readingListItem.findUnique({
      where: {
        readingListId_articleId: { readingListId, articleId },
      },
      select: { id: true },
    });

    if (!existing) {
      throw new NotFoundError('Article is not in this reading list');
    }

    await prisma.readingListItem.delete({
      where: { id: existing.id },
    });

    res.status(200).json({ removed: true, readingListId, articleId });
  } catch (error) {
    next(error);
  }
}

