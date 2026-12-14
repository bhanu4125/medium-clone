import type { NextFunction, Response } from 'express';
import { ForbiddenError, NotFoundError, UnauthorizedError } from '../../lib/errors.js';
import { prisma } from '../../lib/prisma.js';
import type { AuthenticatedRequest } from '../../middleware/auth.js';
import type { CreateHighlightInput } from './highlights.schema.js';

export async function getArticleHighlightsHandler(
  req: AuthenticatedRequest,
  res: Response,
  next: NextFunction,
): Promise<void> {
  try {
    const { id: articleId } = req.params as { id: string };

    const highlights = await prisma.highlight.findMany({
      where: { articleId },
      orderBy: { createdAt: 'desc' },
      include: {
        user: {
          select: { id: true, name: true, username: true, avatarUrl: true },
        },
      },
    });

    const quoteCounts = new Map<string, { quote: string; count: number }>();
    for (const h of highlights) {
      const key = h.quote.trim().toLowerCase();
      const existing = quoteCounts.get(key);
      if (existing) {
        existing.count += 1;
      } else {
        quoteCounts.set(key, { quote: h.quote, count: 1 });
      }
    }

    let topHighlight: { quote: string; count: number } | null = null;
    for (const entry of quoteCounts.values()) {
      if (!topHighlight || entry.count > topHighlight.count) {
        topHighlight = entry;
      }
    }

    res.status(200).json({
      highlights,
      topHighlight,
    });
  } catch (error) {
    next(error);
  }
}

export async function createHighlightHandler(
  req: AuthenticatedRequest,
  res: Response,
  next: NextFunction,
): Promise<void> {
  try {
    if (!req.user) throw new UnauthorizedError();

    const { id: articleId } = req.params as { id: string };
    const data = req.body as CreateHighlightInput;

    const article = await prisma.article.findUnique({
      where: { id: articleId },
      select: { id: true },
    });

    if (!article) {
      throw new NotFoundError('Article not found');
    }

    const highlight = await prisma.highlight.create({
      data: {
        articleId,
        userId: req.user.sub,
        quote: data.quote,
        note: data.note ?? null,
        color: data.color,
        startPos: data.startPos,
        endPos: data.endPos,
      },
      include: {
        user: {
          select: { id: true, name: true, username: true, avatarUrl: true },
        },
      },
    });

    res.status(201).json({ highlight });
  } catch (error) {
    next(error);
  }
}

export async function deleteHighlightHandler(
  req: AuthenticatedRequest,
  res: Response,
  next: NextFunction,
): Promise<void> {
  try {
    if (!req.user) throw new UnauthorizedError();

    const { id } = req.params as { id: string };

    const existing = await prisma.highlight.findUnique({
      where: { id },
      select: { id: true, userId: true },
    });

    if (!existing) {
      throw new NotFoundError('Highlight not found');
    }
    if (existing.userId !== req.user.sub) {
      throw new ForbiddenError('You can only delete your own highlights');
    }

    await prisma.highlight.delete({ where: { id } });
    res.status(200).json({ deleted: true, id });
  } catch (error) {
    next(error);
  }
}

