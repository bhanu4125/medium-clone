import { ArticleStatus } from '@prisma/client';
import { Router, type NextFunction, type Request, type Response } from 'express';
import { prisma } from '../../lib/prisma.js';
import { validate } from '../../middleware/validate.js';
import { articleIdParamsSchema } from './articles.crud.schema.js';

const articlesRelatedRouter = Router();

articlesRelatedRouter.get(
  '/:id/related',
  validate(articleIdParamsSchema, 'params'),
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const { id } = req.params as { id: string };
      const items = await prisma.article.findMany({
        where: { id: { not: id }, status: ArticleStatus.PUBLISHED },
        orderBy: { publishedAt: 'desc' },
        take: 3,
        select: {
          id: true,
          title: true,
          slug: true,
          readingTimeMins: true,
          author: { select: { id: true, name: true, username: true } },
        },
      });
      res.status(200).json({ items });
    } catch (error) {
      next(error);
    }
  },
);

export { articlesRelatedRouter };
